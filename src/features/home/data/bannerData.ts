import headphoneImg from '../../../assets/images/headphone.avif';

export interface BannerData {
  discount: string;
  title: string;
  date: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  productName: string;
  saleTitle: string;
  description: string;
  buttonText: string;
}

export const MAIN_BANNER_DATA: BannerData = {
  discount: '30% OFF',
  title: 'FINE SMILE',
  date: '10 Jan to 28 Jan',
  image: headphoneImg,
  imageWidth: 500,
  imageHeight: 500,
  productName: 'Air Solo Bass',
  saleTitle: 'Winter Sale',
  description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque reiciendis',
  buttonText: 'Shop',
};