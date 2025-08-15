interface IproductMore {
  sellerId: string;
  stock: number;
  price: number;
  discount: number;
}

interface Iproduct {
  id: string;
  seriesName: string;
  vol: number;
  title: string;
  description: string;
  category: string;
  genres: string;
  image: string;
  review: string;
  sellers: IproductMore[];
}
interface IpriceDetails {
  totalMrp: number;
  discountMrp: number;
  Fee: number;
  FinalAmount: number;
}
