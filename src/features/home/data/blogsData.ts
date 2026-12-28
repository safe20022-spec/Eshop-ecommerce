import blog1Img from '../../../assets/images/blog-1.avif';
import blog2Img from '../../../assets/images/blog-2.avif';
import blog3Img from '../../../assets/images/blog-3.avif';

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  author: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
}

export const RECENT_NEWS_DATA: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to choose perfect smartwatch',
    subtitle: 'minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis meiores molestiae...',
    publishedAt: 'Jan 20, 2024',
    author: 'Dilshad',
    image: blog1Img,
    imageWidth: 564,
    imageHeight: 376,
  },
  {
    id: 'b2',
    title: 'How to choose perfect gadget',
    subtitle: 'minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis meiores molestiae...',
    publishedAt: 'Jan 20, 2024',
    author: 'Satya',
    image: blog2Img,
    imageWidth: 563,
    imageHeight: 254,
  },
  {
    id: 'b3',
    title: 'How to choose perfect VR headset',
    subtitle: 'minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis meiores molestiae...',
    publishedAt: 'Jan 20, 2024',
    author: 'Sabir',
    image: blog3Img,
    imageWidth: 563,
    imageHeight: 375,
  },
];