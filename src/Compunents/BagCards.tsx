import { X } from "lucide-react";
import type React from "react";

interface Iprops {
  product: Iproduct;
  selectedProducts: Iproduct[];
  setProducts: React.Dispatch<React.SetStateAction<Iproduct[]>>;
  setSelectedProducts: React.Dispatch<React.SetStateAction<Iproduct[]>>;
}
const BagCards: React.FC<Iprops> = ({
  product,
  selectedProducts,
  setProducts,
  setSelectedProducts,
}) => {
  const stock = product.sellers.find((e) => e.stock > 0) || product.sellers[0];

  return (
    <div className="w-full m-2 p-3 flex items-center space-x-2 text-sm border border-gray-300 dark:border-gray-500 rounded-lg relative bg-white dark:bg-black/20">
      {/* product img */}
      <img
        className=" h-[8rem] px-6 object-contain"
        src={product.image}
        alt="productImg"
      />
      {/* about Product */}
      <div className="w-[50%] sx:w-[60%] p-2">
        <h3 className="text-violet-600 font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
          {product.seriesName}
        </h3>
        <span className="block text-gray-500 whitespace-nowrap overflow-hidden text-ellipsis">
          {product.title}
        </span>
        {/* product price display con */}
        <div className="xl:flex items-center justify-start space-x-2 whitespace-nowrap ">
          <span className="font-semibold text-violet-600">
            Rs.{" "}
            {Math.floor(stock?.price - (stock?.price * stock?.discount) / 100)}
          </span>{" "}
          <span className="text-xs text-gray-500 line-through">
            Rs.{" "}
            {product.sellers.find((e) => e.stock > 0)?.price ??
              product.sellers[0].price}
          </span>
          <span className="text-xs text-violet-600">
            ({" "}
            {product.sellers.find((e) => e.stock > 0)?.discount ??
              product.sellers[0].discount}
            % OFF )
          </span>
        </div>
        {stock.stock <= 5 && (
          <span className="block text-start font-semibold text-violet-600">
            Few left: {product.sellers.find((e) => e.stock > 0)?.stock ?? 0}
          </span>
        )}
      </div>
      {/*  product qty con */}
      <div className="w-[15%]">
        <span className="font-semibold dark:font-normal">Qty:</span>{" "}
        <select
          className="outline-none border border-gray-300 dark:border-gray-500 rounded-md dark:bg-black/20 text-violet-700"
          name=""
          id=""
        >
          <option value="">1</option>
          <option value="">2</option>
          <option value="">3</option>
          <option value="">4</option>
        </select>
      </div>
      {/* remove buttom */}
      <X
        className="absolute right-4 top-4 bg-gray-300 dark:bg-black/20 backdrop-blur-lg rounded-full p-1"
        size={22}
        onClick={() => {
          setSelectedProducts((prev) =>
            prev.length > 0 ? prev.filter((obj) => obj.id !== product.id) : prev
          );
          setProducts((prev) => prev.filter((obj) => obj.id !== product.id));
        }}
      />
      {/* checkBox selected item */}
      <input
        className="absolute top-4 left-2 outline-none h-4 w-4 accent-violet-700"
        type="checkbox"
        checked={selectedProducts.some((obj) => obj.id === product.id)}
        onChange={(e) => {
          if (e.target.checked) {
            setSelectedProducts((prev) =>
              prev.length > 0
                ? prev.some((obj) => obj.id === product.id)
                  ? prev
                  : [product, ...prev]
                : [product]
            );
          } else {
            setSelectedProducts((prev) =>
              prev.length > 0
                ? prev.filter((obj) => obj.id !== product.id)
                : prev
            );
          }
        }}
      />
    </div>
  );
};

export default BagCards;
