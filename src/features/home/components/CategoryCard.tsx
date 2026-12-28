import React from 'react';
import { Link } from 'react-router-dom';
import type { CategoryBanner } from '../data/categoryBanners';

interface CategoryCardProps {
  item: CategoryBanner;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ item }) => {
  const {
  id,
  slug,
  subtitle,
  title,
  bgTitle,
  buttonText,
  bgColor,
  textColor,
  buttonBg,
  buttonTextColor,
  imgUrl,
  isWide,
  imgWidth,
  imgHeight,
} = item;

  const categoryParam = encodeURIComponent(String(slug ?? id));
  const shopUrl = `/shop?category=${categoryParam}`;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl ${bgColor} ${textColor} p-6 sm:p-8 flex flex-col justify-between min-h-80 group shadow-sm hover:shadow-xl transition-shadow duration-300`}
    >
      {/* Content Side */}
      <div className="z-10 flex flex-col justify-between h-full items-start">
        <div className={isWide ? 'max-w-[60%] sm:max-w-[65%]' : 'max-w-[75%]'}>
          <span className="text-xs sm:text-sm font-semibold opacity-80 uppercase tracking-wider block mb-1">
            {subtitle}
          </span>
          <h3 className="text-xl sm:text-2xl font-black leading-tight mb-1">
            {title}
          </h3>

          {/* Decorative Background Text (Hidden from Screen Readers) */}
          <span
            aria-hidden="true"
            className="text-3xl sm:text-4xl lg:text-5xl font-black opacity-15 uppercase tracking-wider select-none leading-none block pointer-events-none"
          >
            {bgTitle}
          </span>
        </div>

        <Link
          to={shopUrl}
          className={`${buttonBg} ${buttonTextColor} text-xs sm:text-sm font-extrabold px-7 py-3 rounded-full shadow-md transition-transform duration-300 transform group-hover:scale-105 active:scale-95 cursor-pointer mt-4 inline-block`}
          aria-label={`Browse products in ${title}`}
        >
          {buttonText}
        </Link>
      </div>

      {/* Product/Category Image */}
      <img
        src={imgUrl}
        alt={title}
        loading="lazy"
        width={imgWidth}
        height={imgHeight}
        className={`absolute object-contain transform group-hover:scale-105 transition-transform duration-500 z-0 pointer-events-none ${
          isWide
            ? 'right-2 sm:right-6 -bottom-2 w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72'
            : '-right-2 -bottom-2 w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64'
        }`}
      />
    </div>
  );
};