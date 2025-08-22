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
  id: string;
  city: string;
  name: string;
  state: string;
  mobile: string;
  address: string;
  pincode: string;
  locality: string;
  addressType: string;
  defaultAddress: boolean;
}
