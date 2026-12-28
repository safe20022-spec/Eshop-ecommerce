import macbook from '../../../assets/images/macbook.avif';
import earphone from '../../../assets/images/earphone.avif';
import gadget from '../../../assets/images/watch.avif';
import console from '../../../assets/images/gaming.avif';
import oculus from '../../../assets/images/vr.avif';
import speaker from '../../../assets/images/speaker.avif';
export interface CategoryBanner {
  id: string;
  slug?: string;
  subtitle: string;
  title: string;
  bgTitle: string;
  buttonText: string;
  bgColor: string;
  textColor: string;
  buttonBg: string;
  buttonTextColor: string;
  imgUrl: string;
  isWide?: boolean;
  imgWidth: number;
  imgHeight: number;
}

export const CATEGORY_BANNERS: CategoryBanner[] = [
  {
    id: 'Earphone',
    subtitle: 'Enjoy',
    title: 'With',
    bgTitle: 'Earphone',
    buttonText: 'Browse',
    bgColor: 'bg-gradient-to-br from-gray-900 to-black',
    textColor: 'text-white',
    buttonBg: 'bg-red-600 hover:bg-red-700',
    buttonTextColor: 'text-white',
    imgUrl: earphone, 
    imgWidth: 370,
    imgHeight: 390,
  },
  {
    id: 'Gadget',
    subtitle: 'Enjoy',
    title: 'With',
    bgTitle: 'Gadget',
    buttonText: 'Browse',
    bgColor: 'bg-amber-400',
    textColor: 'text-white',
    buttonBg: 'bg-white hover:bg-gray-100',
    buttonTextColor: 'text-amber-500',
    imgUrl: gadget,
    imgWidth: 414,
    imgHeight: 276,
  },
  {
    id: 'Laptop',
    subtitle: 'Enjoy',
    title: 'With',
    bgTitle: 'Laptop',
    buttonText: 'Browse',
    bgColor: 'bg-red-600',
    textColor: 'text-white',
    buttonBg: 'bg-white hover:bg-gray-100',
    buttonTextColor: 'text-red-600',
    imgUrl: macbook,
    isWide: true, 
    imgWidth: 474,
    imgHeight: 474,
  },
  {
    id: 'CONSOLE',
    subtitle: 'Enjoy',
    title: 'With',
    bgTitle: 'Console',
    buttonText: 'Browse',
    bgColor: 'bg-gray-200 dark:bg-gray-800',
    textColor: 'text-gray-900 dark:text-white',
    buttonBg: 'bg-red-600 hover:bg-red-700',
    buttonTextColor: 'text-white',
    imgUrl: console,
    isWide: true, 
    imgWidth: 319,
    imgHeight: 300,
  },
  {
    id: 'Oculus',
    subtitle: 'Enjoy',
    title: 'With',
    bgTitle: 'Oculus',
    buttonText: 'Browse',
    bgColor: 'bg-emerald-500',
    textColor: 'text-white',
    buttonBg: 'bg-white hover:bg-gray-100',
    buttonTextColor: 'text-emerald-600',
    imgUrl: oculus,
    imgWidth: 319,
    imgHeight: 282,
  },
  {
    id: 'Speakers',
    subtitle: 'Enjoy',
    title: 'With',
    bgTitle: 'Speakers',
    buttonText: 'Browse',
    bgColor: 'bg-blue-600',
    textColor: 'text-white',
    buttonBg: 'bg-white hover:bg-gray-100',
    buttonTextColor: 'text-blue-600',
    imgUrl: speaker,
    imgWidth: 298,
    imgHeight: 290,
  },
];