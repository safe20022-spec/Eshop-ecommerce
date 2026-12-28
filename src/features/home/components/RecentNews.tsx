import React from 'react';
import { useInView } from 'react-intersection-observer';
import { isAxiosError } from 'axios';
import { AlertCircle, RotateCcw, WifiOff } from 'lucide-react';
import { BlogCard } from './BlogCard';
import { RecentNewsSkeleton } from './RecentNewsSkeleton';
import { useBlogs } from '../hooks/useBlogs';

export const RecentNews: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const {
    data: blogs,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useBlogs(inView);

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
          description: 'We are having trouble loading articles from the server right now.',
          offline: false,
        };
      }
    }

    return {
      title: 'Failed to load news',
      description: 'Something went wrong while fetching the latest articles. Please try again.',
      offline: false,
    };
  };

  if (!inView) {
    return <div ref={ref} className="min-h-[360px] py-16" />;
  }

  const validBlogs = Array.isArray(blogs) ? blogs : [];

  return (
    <section
      ref={ref}
      className="w-full px-4 sm:px-6 md:px-12 py-12 md:py-16"
      aria-labelledby="recent-news-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-2 mb-10 md:mb-12">
          <h2
            id="recent-news-heading"
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight"
          >
            Recent News
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md">
            Catch up on our latest insights, product trends, and store announcements.
          </p>
        </div>

        {isLoading && <RecentNewsSkeleton />}

        {!isLoading && isError && validBlogs.length === 0 && (() => {
          const errInfo = getErrorMessage();
          return (
            <div
              role="alert"
              className="max-w-md mx-auto text-center bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-3xl p-8"
            >
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/40 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                {errInfo.offline ? <WifiOff size={24} /> : <AlertCircle size={24} />}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                {errInfo.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-6">
                {errInfo.description}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-md transition-colors cursor-pointer"
              >
                <RotateCcw size={16} className={isFetching ? 'animate-spin' : ''} />
                {isFetching ? 'Retrying...' : 'Try Again'}
              </button>
            </div>
          );
        })()}

        {!isLoading && isError && validBlogs.length > 0 && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 text-amber-900 dark:text-amber-200 px-4 py-3 rounded-2xl text-xs sm:text-sm"
          >
            <span>Showing saved articles because updating from the server failed.</span>
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="font-bold underline hover:no-underline cursor-pointer shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && validBlogs.length === 0 && (
          <div className="text-center py-10 text-gray-500 dark:text-gray-400 text-sm">
            No articles available right now.
          </div>
        )}

        {!isLoading && validBlogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {validBlogs.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};