import { useState } from "react";
import { ChevronRight, CalendarSync, ChevronDown } from "lucide-react";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";
import {
  useGetProductsQuery,
  useGetSingleProductQuery,
} from "../services/backendProducts";
import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import { useUser } from "@clerk/clerk-react";
import toast from "react-hot-toast";

const ProductDetailsPage = () => {
  const { user, isLoaded } = useUser();
  const wishlistArray = (user?.unsafeMetadata?.wishlist as string[]) || [];
  const bagItemsArray = (user?.unsafeMetadata?.bagitems as string[]) || [];
  const pramas = useParams<{ id: string }>();
  const { data: singleProduct, isLoading } = useGetSingleProductQuery(
    pramas.id || ""
  );

  const { data: similerProducts } = useGetProductsQuery(
    `category=${singleProduct?.product?.category}&${singleProduct?.product?.genres}`
  );

  const [isAddingToWishlist, setIsAddingToWishlist] = useState<boolean>(false);
  const [isRemoving, setIsRemoving] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleAddToWishList = async (_id: string) => {
    if (!isLoaded) return;
    if (isLoading) return;
    if (isAddingToWishlist) return;
    if (!user) {
      return navigate("/login", {
        state: { pathName: location.pathname.toString() },
        replace: true,
      });
    }

    setIsAddingToWishlist(true);

    try {
      if (wishlistArray?.includes(_id)) {
        return toast.error("Already in wishlist");
      }
      if (bagItemsArray?.includes(_id)) {
        return toast.error("Already in Bag");
      }

      const res = await user.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          wishlist: wishlistArray?.length > 0 ? [...wishlistArray, _id] : [_id],
        },
      });

      if (res) {
        toast.success("Added to wishlist");
      }
    } catch (error: any) {
      if (error.errors && Array.isArray(error.errors)) {
        error.errors.forEach((err: any) => {
          toast.error(err.message || "Something went wrong");
        });
      } else {
        toast.error(error.message || "Unexpected error occurred");
      }
    } finally {
      setIsAddingToWishlist(false);
    }
  };

  const handleAddToBag = async (productId: string) => {
    if (!isLoaded) return;
    if (isLoading) return;
    if (isRemoving) return;
    if (!user) {
      return navigate("/login", {
        state: { pathName: location.pathname.toString() },
        replace: true,
      });
    }

    setIsRemoving(true);

    try {
      if (bagItemsArray?.includes(productId)) {
        return toast.error("Already in bag");
      } else {
        const res = await user?.update({
          unsafeMetadata: {
            ...user.unsafeMetadata,
            bagitems:
              bagItemsArray.length > 0
                ? [...bagItemsArray, productId]
                : [productId],
          },
        });

        if (res) {
          toast.success("Added to the bag");
        }
      }
    } catch (error: any) {
      if (error.errors && Array.isArray(error.errors)) {
        error.errors.forEach((err: any) =>
          toast.error(err.message || "Something went wrong")
        );
      } else {
        toast.error(error.message || "Unexpected error occurred");
      }
    } finally {
      setIsRemoving(false);
    }
  };

  if (!pramas.id) return <p>error page</p>;
  if (isLoading) return <p>loading...</p>;
  if (!singleProduct?.product) return <p>error Page</p>;
  return (
    <main className="space-y-6">
      {/* product details */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 1,
            ease: "easeOut",
            staggerChildren: 0.35,
            delay: 0.5,
          },
        }}
        className="grid xl:grid-cols-2 px-4 max-xl:space-y-3"
      >
        {/* product leftSide Con */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          className="xl:px-10"
        >
          {/* DISPLAY NAVIGATION */}
          <h2 className="my-6 max-xl:text-center text-violet-800">
            <span>{singleProduct.product.category}</span>{" "}
            <ChevronRight className="inline-block" />
            <span>{singleProduct.product.genres}</span>
            <ChevronRight className="inline-block" />
            <span>{singleProduct.product.seriesName}</span>
            <ChevronRight className="inline-block" />
            <span className="text-white font-bold">
              {singleProduct.product.title}
            </span>
          </h2>
          <img
            className="mx-auto px-8 h-[80%] object-cover rounded-lg"
            src={singleProduct.product.image}
            alt="productImg"
          />
        </motion.div>

        {/* Product rightSide Con*/}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          className="xl:px-10 space-y-3"
        >
          <h2 className="mt-6 text-lg text-violet-800 font-bold">
            {singleProduct.product.seriesName}
          </h2>
          <h3 className="text-2xl text-white font-extrabold">
            {singleProduct.product.title}
          </h3>

          {/* price & review Con */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
            className="flex justify-between items-center"
          >
            {/* price */}
            <div className="space-x-4">
              <span className="line-through text-gray-200">
                {singleProduct.product.sellers[0].price.toFixed(2)}
              </span>
              <span className="text-violet-800 text-2xl font-bold">
                Rs.{" "}
                {Math.round(
                  singleProduct.product.sellers[0].price -
                    (singleProduct.product.sellers[0].price *
                      singleProduct.product.sellers[0].discount) /
                      100
                ).toFixed(2)}
              </span>
            </div>
            {/* review */}
            <span className="text-violet-800 dark:text-gray-200 font-semibold">
              {singleProduct.product.ratingCount} reviews
            </span>
          </motion.div>

          {/* Description Con*/}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
          >
            <h3 className="text-lg font-semibold text-violet-800">
              Descripton:-
            </h3>
            <p className="text-sm font-semibold text-gray-300">
              {singleProduct.product.description}
            </p>
          </motion.div>

          {/* seasons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
          >
            <h3 className="font-semibold text-violet-800">
              Vol:{" "}
              <span className="text-gray-300">{singleProduct.product.vol}</span>
            </h3>
            <p> list of season </p>
          </motion.div>

          {/* buttons con */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
            className="flex items-center justify-evenly font-bold space-x-4"
          >
            <button
              type="button"
              disabled={
                wishlistArray?.includes(singleProduct?.product?._id) ||
                isAddingToWishlist
              }
              onClick={() =>
                handleAddToWishList(singleProduct?.product?._id || "")
              }
              className="py-2 w-[50%] text-violet-600 bg-white/25 dark:bg-black/25 rounded-xl border border-gray-300 dark:border-black hover:bg-violet-700 dark:hover:bg-violet-900 hover:border-violet-700 dark:hover:border-violet-900 hover:text-white active:bg-violet-950 dark:active:bg-violet-400 backdrop-blur-md"
            >
              {wishlistArray?.includes(singleProduct?.product?._id)
                ? "wished"
                : " Add to Wishlist"}
            </button>
            <button
              disabled={
                bagItemsArray?.includes(singleProduct?.product?._id) ||
                isRemoving
              }
              onClick={() => {
                handleAddToBag(singleProduct?.product?._id || "");
              }}
              className="py-2 w-[50%] text-violet-600 bg-white/35 dark:bg-black/35 rounded-xl border border-gray-300 dark:border-black hover:bg-violet-700 dark:hover:bg-violet-900 hover:border-violet-700 dark:hover:border-violet-900 hover:text-white active:bg-violet-950 dark:active:bg-violet-400"
            >
              Add to Bag
            </button>
          </motion.div>

          {/* delivery terms & condition con */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
          >
            <span className="inline-block underline text-xs text-violet-800 font-semibold">
              Delivery Terms & Condition
            </span>
            <h3 className="my-2 text-viaolet-700 text-gray-300 font-bold">
              Secure your payment guarantee.
            </h3>
            {/* payment logos */}
            <div className="flex items-center space-x-4 justify-start">
              <img
                className="h-[2rem] bg-white/35 dark:bg-black/35 px-3 rounded-md backdrop:blur-md"
                src="https://img.icons8.com/?size=100&id=13608&format=png&color=000000"
                alt="visa"
              />
              <img
                className="h-[2rem] bg-white/35 dark:bg-black/35 px-3 rounded-md backdrop:blur-md"
                src="https://cdn.iconscout.com/icon/free/png-256/free-mastercard-25-675722.png?f=webp&w=128"
                alt="masterCard"
              />
              <img
                className="h-[2rem] bg-white/35 dark:bg-black/35 px-3 rounded-md backdrop:blur-md"
                src="https://cdn.iconscout.com/icon/free/png-256/free-paypal-58-711793.png?f=webp&w=128"
                alt="payPal"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
            className="border text-gray-300 border-violet-800 p-3 space-y-4 rounded-md"
          >
            <h3 className="flex text-violet-800 items-center space-x-2">
              <CalendarSync className="inline-block" />{" "}
              <span className="font-semibold">Return</span>
            </h3>
            <hr className="border-violet-800 rotate-180" />
            <p className="text-xs font-semibold whitespace-nowrap">
              You have 7 days to return item(s) using any of the following
              methods:
            </p>
            <ul className="list-disc text-xs font-semibold whitespace-nowrap px-4 space-y-2">
              <li>Free store return.</li>
              <li>Free return via USPS Dropoff service.</li>
            </ul>
          </motion.div>
        </motion.div>
      </motion.section>
      {/* display similer Products */}
      {similerProducts?.products && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              duration: 1,
              ease: "easeOut",
              staggerChildren: 0.35,
            },
          }}
          viewport={{ once: true, amount: 0.2 }} // triggers when 20% visible, only once
          className="px-4 xl:px-10"
        >
          <h2 className="text-violet-800 text-2xl font-bold">
            Similer Series <ChevronDown className="inline-block" />
          </h2>
          <ScrollableAutoCards items={similerProducts.products} />
        </motion.section>
      )}
    </main>
  );
};

export default ProductDetailsPage;
