import {
  ChevronRight,
  CircleX,
  ClipboardClock,
  PackageCheck,
} from "lucide-react";

interface IorderCardsProps {
  productObj: IorderItems;
  ordObj?: IOrder;
  setOrderDetail: React.Dispatch<
    React.SetStateAction<{
      view: boolean;
      ordObj: IOrder | null;
      viewPrdt: IorderItems | null;
    }>
  >;
}

const OrderCards: React.FC<IorderCardsProps> = ({
  productObj,
  ordObj,
  setOrderDetail,
}) => {
  return (
    <article className="bg-white/20 rounded-sm p-4">
      {/* order status section */}
      <section className="flex items-center my-1 gap-2">
        {productObj.status == "pending" ? (
          <ClipboardClock
            className="bg-gray-100 rounded-full p-1 text-accent"
            size={28}
          />
        ) : productObj.status === "confermed" ? (
          <PackageCheck />
        ) : productObj.status === "cancelled" ? (
          <CircleX />
        ) : null}
        <div className="flex flex-col items-start justify-center font-bold text-sm text-gray-300">
          <span>{productObj.status}</span>
          <span>{new Date(productObj.productId.createdAt).toDateString()}</span>
        </div>
      </section>
      {/* order product con */}
      <div
        className="flex items-center justify-between bg-white/30 hover:bg-white/50 transition-colors duration-300 ease-in-out px-6 rounded-sm cursor-pointer"
        onClick={() =>
          setOrderDetail((prev) => ({
            ...prev,
            view: true,
            ordObj: ordObj ?? prev.ordObj,
            viewPrdt: productObj ?? prev.viewPrdt,
          }))
        }
      >
        <div className="flex gap-4 items-center p-2">
          <img
            className="bg-red-500 h-[12vh] w-[4vw] rounded-md"
            src={productObj.productId.image}
            alt="product img"
            loading="lazy"
          />
          <div>
            <h2 className="text-primaryColor font-bold text-base">
              {productObj.productId.title}
            </h2>
            <p className="text-texts font-semibold text-sm">
              {productObj.productId.description}
            </p>
          </div>
        </div>

        <ChevronRight />
      </div>
    </article>
  );
};

export default OrderCards;
