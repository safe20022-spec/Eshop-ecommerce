import React from 'react';
import { useInView } from 'react-intersection-observer';
import { isAxiosError } from 'axios';
import { RefreshCw, WifiOff, AlertCircle } from 'lucide-react';
import { FeaturedProductCard } from './FeaturedProductCard';
import { ProductsSkeletonLoader } from './ProductsSkeletonLoader';
import { useFeaturedProducts } from '../hooks/useFeaturedProducts';

export const FeaturedProducts: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const {
    data: featuredProducts,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useFeaturedProducts(inView);

  const getErrorMessage = () => {
    if (isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        return {
          title: 'Request Timed Out',
          description: 'The server took too long to respond. Please try again.',
          offline: false,
        };
      }
      if (!error.response) {
        return {
          title: 'Network Error',
          description: 'Unable to reach the server right now. Please try again in a moment.',
          offline: true,
        };
      }
      if (error.response.status >= 500) {
        return {
          title: 'Server Unavailable',
          description: 'We are having trouble loading products from the server right now.',
          offline: false,
        };
      }
    }

    return {
      title: 'Failed to Load Featured Products',
      description: 'Something went wrong while fetching products. Please try again.',
      offline: false,
    };
  };

  if (!inView) {
    return <div ref={ref} className="min-h-[400px]" />;
  }

  return (
    <section
      ref={ref}
      className="w-full px-4 sm:px-6 md:px-12 py-12"
      aria-labelledby="featured-products-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-2 mb-10">
          <span className="text-red-600 font-bold text-sm tracking-wider uppercase">
            Best Products
          </span>
          <h2
            id="featured-products-heading"
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight"
          >
            Featured Products
          </h2>
          <div className="w-16 h-1 bg-red-600 rounded-full mt-1" aria-hidden="true" />
        </div>

        {isLoading && <ProductsSkeletonLoader />}

        {!isLoading && isError && (!featuredProducts || featuredProducts.length === 0) && (() => {
          const errInfo = getErrorMessage();
          return (
            <div
              role="alert"
              className="flex flex-col items-center justify-center text-center bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-3xl p-8 sm:p-10 max-w-lg mx-auto space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center">
                {errInfo.offline ? <WifiOff size={22} /> : <AlertCircle size={22} />}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {errInfo.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {errInfo.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} />
                {isFetching ? 'Retrying...' : 'Try Again'}
              </button>
            </div>
          );
        })()}

        {!isLoading && isError && featuredProducts && featuredProducts.length > 0 && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 text-amber-900 dark:text-amber-200 px-4 py-3 rounded-2xl text-xs sm:text-sm"
          >
            <span>Showing saved products because updating from the server failed.</span>
            <button
              type="button"
              onClick={() => refetch()}
              className="font-bold underline hover:no-underline cursor-pointer shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && (!featuredProducts || featuredProducts.length === 0) && (
          <div className="text-center py-10 text-gray-500 dark:text-gray-400 text-sm">
            No featured products available right now.
          </div>
        )}
        {/* Best Case */}
        {!isLoading && featuredProducts && featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <FeaturedProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};