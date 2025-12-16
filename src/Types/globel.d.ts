interface IProductMore {
  sellerId: string;
  stock: number;
  price: number;
  discount: number;
  salesCount: number;
}

enum ProductCategory {
  LightNovel = "light-novel",
  Manga = "manga",
  Comics = "comics",
}

interface IProduct {
  _id: string;
  seriesName: string;
  title: string;
  description: string;
  vol: number;
  image: string;
  category: ProductCategory;
  genres: string;
  reviews: string[];
  rating: number;
  ratingCount: number;
  sellers: IProductMore[];
  createdAt: Date;
  updatedAt: Date;
}

interface IBagProducts extends IProduct {
  orderQty: number;
}

interface IUserBagObj {
  id: string;
  qty: number;
}

interface IpriceDetails {
  totalMrp: number;
  discountMrp: number;
  Fee: number;
  FinalAmount: number;
}

interface PostOffice {
  Name: string;
  District: string;
  State: string;
  Block?: string;
  Taluk?: string;
}

interface PincodeResponse {
  Message: string;
  Status: string;
  PostOffice: PostOffice[] | null;
}

interface IuserAddress {
  _id: string;
  name: string;
  mobile: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  addressType: string;
  defaultAddress: boolean;
}

interface IorderItems {
  productId: IProduct;
  sellerId: string;
  qty: number;
  discount: number;
  discountMRP: number;
  mrp: number;
  total?: number;
  status: string;
}
interface IOrder {
  _id: string;
  userId: string;
  orderItems: IorderItems[];
  paymentMode: string;
  grandTotal: number;
}
interface IGetOrderResponse {
  success: boolean;
  message: string;
  orders: IOrder[];
}
