import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { RootLayout } from './components/layout/RootLayout';
import { HomePage } from './features/home/HomePage';
import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
import { useCartStore } from './features/cart/store/useCartStore';

const ShopPage = lazy(() =>
  import('./features/shop/ShopPage').then((m) => ({ default: m.ShopPage }))
);
const ProductDetailsPage = lazy(() =>
  import('./features/shop/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage }))
);
const CartDrawer = lazy(() =>
  import('./features/cart/components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const CheckoutPage = lazy(() =>
  import('./features/checkout/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const OrderDetailsPage = lazy(() =>
  import('./features/checkout/OrderDetailsPage').then((m) => ({ default: m.OrderDetailsPage }))
);
const OrdersPage = lazy(() =>
  import('./features/checkout/OrdersPage').then((m) => ({ default: m.OrdersPage }))
);
const Login = lazy(() =>
  import('./features/auth/LoginPage').then((m) => ({ default: m.Login }))
);
const Register = lazy(() =>
  import('./features/auth/signupPage').then((m) => ({ default: m.Register }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
);

export const App: React.FC = () => {
  const isCartOpen = useCartStore((state) => state.isOpen);

  return (
    <BrowserRouter>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      {isCartOpen && (
        <Suspense fallback={null}>
          <CartDrawer />
        </Suspense>
      )}

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="shop/:id" element={<ProductDetailsPage />} />
            <Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
            <Route path="/orders/:orderId" element={<ProtectedRoute><OrderDetailsPage /></ProtectedRoute>} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;