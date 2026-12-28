import slide_image_1 from '../../../assets/images/headphone.avif';
import slide_image_2 from '../../../assets/images/vr.avif';
import slide_image_3 from '../../../assets/images/macbook.avif';

export interface SlideData {
  id: string;
  subtitle: string;
  title: string;
  bgTitle: string;
  buttonText: string;
  imgUrl: string;
  category: string;
  imgWidth: number;
  imgHeight: number;
}

export const HERO_SLIDES: SlideData[] = [
  {
    id: 'slide-1',
    subtitle: 'Beats Solo',
    title: 'Wireless',
    bgTitle: 'HEADPHONE',
    buttonText: 'Shop By Category',
    imgUrl: slide_image_1,
    category: 'headphone',
    imgWidth: 500,
    imgHeight: 500,
  },
  {
    id: 'slide-2',
    subtitle: 'Beats Solo',
    title: 'Wireless',
    bgTitle: 'VIRTUAL',
    buttonText: 'Shop By Category',
    imgUrl: slide_image_2,
    category: 'vr',
    imgWidth: 319,
    imgHeight: 282,
  },
  {
    id: 'slide-3',
    subtitle: 'Beats Solo',
    title: 'Branded',
    bgTitle: 'LAPTOPS',
    buttonText: 'Shop By Category',
    imgUrl: slide_image_3,
    category: 'macbook',
    imgWidth: 474,
    imgHeight: 474,
  },
];