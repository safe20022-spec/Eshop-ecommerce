import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { apiClient } from '../../../api/axios';
import { useAuthStore } from '../../auth/store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import type { CartItem } from '../types';
import type { Product } from '../../shop/data/mockProducts';

const GUEST_CART_KEY = 'eshop_guest_cart';

const readGuestCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
};

const writeGuestCart = (items: CartItem[]) => {
  try {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  } catch {
    // تجاهل أخطاء التخزين
  }
};

export const getCartQueryKey = (userId?: string | number) => ['cart', userId ?? 'guest'] as const;

// 1. دالة مستقلة لدمج سلة الضيف عند تسجيل الدخول (تُستدعى في useLogin)
export const mergeCartOnLogin = async (queryClient: QueryClient, userId: string | number) => {
  const guestItems = readGuestCart();
  const queryKey = getCartQueryKey(userId);

  if (guestItems.length === 0) {
    await queryClient.invalidateQueries({ queryKey });
    return;
  }

  try {
    const response = await apiClient.post<{ items: CartItem[] }>('/cart/merge', {
      items: guestItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    });

    const mergedItems = response.data?.items ?? [];
    writeGuestCart([]);
    queryClient.setQueryData(getCartQueryKey('guest'), []);
    queryClient.setQueryData(queryKey, mergedItems);
    await queryClient.invalidateQueries({ queryKey });
  } catch {
    console.error('Failed to merge cart on login');
  }
};

// 2. دالة مستقلة لتصفير السلة عند تسجيل الخروج (تُستدعى في useLogout)
export const resetCartOnLogout = (queryClient: QueryClient) => {
  queryClient.removeQueries({ queryKey: ['cart'] });
  writeGuestCart([]);
  queryClient.setQueryData(getCartQueryKey('guest'), []);
  useCartStore.getState().closeCart();
};

export const useCart = () => {
  const queryClient = useQueryClient();
  const openCart = useCartStore((state) => state.openCart);

  // قراءة حالة المصادقة ومعرّف المستخدم
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = Boolean(user);
  const userId = user?.id;

  const cloudQueryKey = getCartQueryKey(userId);
  const guestQueryKey = getCartQueryKey('guest');

  // جلب السلة السحابية للمستخدم المسجل
  const {
    data: cloudItems = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: cloudQueryKey,
    enabled: isAuthenticated && Boolean(userId),
    queryFn: async () => {
      const response = await apiClient.get<{ items: CartItem[] }>('/cart');
      return response.data?.items ?? [];
    },
  });

  // قراءة سلة الضيف من localStorage عبر TanStack Query
  const { data: guestItems = [] } = useQuery({
    queryKey: guestQueryKey,
    enabled: !isAuthenticated,
    queryFn: () => readGuestCart(),
    initialData: () => readGuestCart(),
    staleTime: Infinity,
  });

  const items = isAuthenticated ? cloudItems : guestItems;

  // دالة مساعدة صغيرة لتحديث localStorage وكاش الضيف معاً
  const syncGuestCart = (nextItems: CartItem[]) => {
    writeGuestCart(nextItems);
    queryClient.setQueryData(guestQueryKey, nextItems);
  };

  // --- طفرات السلة السحابية (للمستخدم المسجل) ---
  const addItemMutation = useMutation({
    mutationFn: async ({ product, quantity }: { product: Product; quantity: number }) => {
      const response = await apiClient.post<{ items: CartItem[] }>('/cart/items', {
        productId: product.id,
        quantity,
      });
      return response.data?.items;
    },
    onMutate: async ({ product, quantity }) => {
      await queryClient.cancelQueries({ queryKey: cloudQueryKey });
      const previousItems = queryClient.getQueryData<CartItem[]>(cloudQueryKey) ?? [];

      const existingItem = previousItems.find((item) => item.id === product.id);
      const nextItems = existingItem
        ? previousItems.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          )
        : [...previousItems, { ...product, quantity }];

      queryClient.setQueryData<CartItem[]>(cloudQueryKey, nextItems);
      openCart();
      return { previousItems };
    },
    onSuccess: (_data, { product }) => {
      toast.success(`${product.title} Added Successfully`);
    },
    onError: (_error, _variables, context) => {
      if (context?.previousItems) {
        queryClient.setQueryData(cloudQueryKey, context.previousItems);
      }
      toast.error('Failed to add item to cart');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: cloudQueryKey });
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, newQuantity }: { id: string; newQuantity: number }) => {
      if (newQuantity <= 0) {
        await apiClient.delete(`/cart/items/${id}`);
      } else {
        await apiClient.patch(`/cart/items/${id}`, { quantity: newQuantity });
      }
    },
    onMutate: async ({ id, newQuantity }) => {
      await queryClient.cancelQueries({ queryKey: cloudQueryKey });
      const previousItems = queryClient.getQueryData<CartItem[]>(cloudQueryKey) ?? [];

      const nextItems = previousItems
        .map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
        .filter((item) => item.quantity > 0);

      queryClient.setQueryData<CartItem[]>(cloudQueryKey, nextItems);
      return { previousItems };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousItems) {
        queryClient.setQueryData(cloudQueryKey, context.previousItems);
      }
      toast.error('Failed to update cart quantity');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: cloudQueryKey });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async ({ id }: { id: string; title?: string }) => {
      await apiClient.delete(`/cart/items/${id}`);
    },
    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: cloudQueryKey });
      const previousItems = queryClient.getQueryData<CartItem[]>(cloudQueryKey) ?? [];

      queryClient.setQueryData<CartItem[]>(
        cloudQueryKey,
        previousItems.filter((item) => item.id !== id)
      );
      return { previousItems };
    },
    onSuccess: (_data, { title }) => {
      if (title) {
        toast.info(`${title} Removed From The Cart`);
      }
    },
    onError: (_error, _variables, context) => {
      if (context?.previousItems) {
        queryClient.setQueryData(cloudQueryKey, context.previousItems);
      }
      toast.error('Failed to remove item from cart');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: cloudQueryKey });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      await apiClient.delete('/cart');
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: cloudQueryKey });
      const previousItems = queryClient.getQueryData<CartItem[]>(cloudQueryKey) ?? [];
      queryClient.setQueryData<CartItem[]>(cloudQueryKey, []);
      return { previousItems };
    },
    onError: (_error, _vars, context) => {
      if (context?.previousItems) {
        queryClient.setQueryData(cloudQueryKey, context.previousItems);
      }
      toast.error('Failed to clear cart');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: cloudQueryKey });
    },
  });

  // --- الدوال العامة التي تستدعيها الواجهة ---

  const addItem = async (product: Product, quantity = 1) => {
    if (!isAuthenticated) {
      const currentCart = readGuestCart();
      const existingItem = currentCart.find((item) => item.id === product.id);

      const nextCart = existingItem
        ? currentCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...currentCart, { ...product, quantity }];

      syncGuestCart(nextCart);
      openCart();
      toast.success(`${product.title} Added To The Cart`);
      return;
    }

    try {
      await addItemMutation.mutateAsync({ product, quantity });
    } catch {}
  };

  const updateQuantity = async (id: string, delta: number) => {
    const currentItem = items.find((item) => item.id === id);
    if (!currentItem) return;

    const newQuantity = currentItem.quantity + delta;

    if (!isAuthenticated) {
      const currentCart = readGuestCart();
      const nextCart = currentCart
        .map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
        .filter((item) => item.quantity > 0);

      syncGuestCart(nextCart);
      return;
    }

    try {
      await updateQuantityMutation.mutateAsync({ id, newQuantity });
    } catch {}
  };

  const removeItem = async (id: string) => {
    const itemToRemove = items.find((item) => item.id === id);

    if (!isAuthenticated) {
      const currentCart = readGuestCart();
      const nextCart = currentCart.filter((item) => item.id !== id);

      syncGuestCart(nextCart);
      if (itemToRemove) {
        toast.info(`${itemToRemove.title} Removed From The Cart`);
      }
      return;
    }

    try {
      await removeItemMutation.mutateAsync({ id, title: itemToRemove?.title });
    } catch {}
  };

  const clearCart = async (showToast = true) => {
    if (!isAuthenticated) {
      syncGuestCart([]);
      if (showToast) {
        toast.warn('Cart Is Empty Now');
      }
      return;
    }

    try {
      await clearCartMutation.mutateAsync();
      if (showToast) {
        toast.warn('Cart Is Empty Now');
      }
    } catch {}
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    totalItems,
    totalPrice,
    isLoading: isAuthenticated ? isLoading : false,
    isError: isAuthenticated ? isError : false,
    isAdding: addItemMutation.isPending,
    isUpdating: updateQuantityMutation.isPending,
    isRemoving: removeItemMutation.isPending,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
};