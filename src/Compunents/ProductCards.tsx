const ProductCards: React.FC<{ product: Iproduct }> = ({ product }) => {
  const stock = product.sellers.find((e) => e.stock > 0) || product.sellers[0];
  return (
    <div className="h-[20rem] p-3 text-sm text-center hover:shadow-lg">
      <img className="mx-auto h-[75%]" src={product.image} alt="productImg" />
      <div className="h-[25%]">
        <span className="block font-semibold text-violet-700 whitespace-nowrap overflow-hidden text-ellipsis">
          {product.seriesName}
        </span>
        <span className="block text-gray-500 dark:text-gray-300 whitespace-nowrap overflow-hidden text-ellipsis">
          {product.title}
        </span>
        <div className="flex items-center justify-center gap-1 ">
          <span className="font-semibold text-violet-700">
            Rs.{" "}
            {Math.floor(stock?.price - (stock?.price * stock?.discount) / 100)}
          </span>{" "}
          <span className="text-xs text-gray-500 dark:text-gray-300 line-through">
            Rs.{" "}
            {product.sellers.find((e) => e.stock > 0)?.price ??
              product.sellers[0].price}
          </span>
          <span className="text-xs text-violet-700">
            ({" "}
            {product.sellers.find((e) => e.stock > 0)?.discount ??
              product.sellers[0].discount}
            % OFF )
          </span>
        </div>
        {stock.stock <= 5 && (
          <span className="block px-9 text-start font-semibold text-violet-700">
            Few left: {product.sellers.find((e) => e.stock > 0)?.stock ?? 0}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductCards;
