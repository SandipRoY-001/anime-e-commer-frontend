const WishListCards: React.FC<{ product: Iproduct }> = ({ product }) => {
  const stock = product.sellers.find((e) => e.stock > 0) || product.sellers[0];
  return (
    <div className="h-[24rem] p-3 text-sm text-center  hover:shadow-lg hover:shadow-gray-400 ">
      <img
        className="mx-auto h-[60%] object-cover"
        src={product.image}
        alt="productImg"
      />
      <div className="h-[40%] my-2 space-x-2">
        <span className="block font-semibold text-violet-600 whitespace-nowrap overflow-hidden text-ellipsis">
          {product.seriesName}
        </span>
        <span className="block text-gray-500 whitespace-nowrap overflow-hidden text-ellipsis">
          {product.title}
        </span>
        <div className="flex items-center justify-center gap-1 ">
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
        <button className="block mx-4 my-2 text-white font-semibold bg-violet-700 p-2 rounded-full w-full active:bg-violet-400 border-none outline-none">
          Add to bag
        </button>
        {stock.stock <= 5 && (
          <span className="block px-9 text-start font-semibold text-violet-600">
            Few left: {product.sellers.find((e) => e.stock > 0)?.stock ?? 0}
          </span>
        )}
      </div>
    </div>
  );
};

export default WishListCards;
