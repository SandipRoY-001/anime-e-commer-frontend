export const canAddToBag = (items: IProduct[], product: IProduct) => {
  const hasStock = product.sellers.some((seller) => seller.stock > 0);
  const alreadyExists = items.some((item) => item._id === product._id);
  return hasStock && !alreadyExists;
};
