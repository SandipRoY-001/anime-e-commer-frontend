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
import AnimeLoader from "./LoadingPage";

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
      toast.success("imworking");
    }
  };

  if (!pramas.id) return <p>error page</p>;
  if (isLoading) return <AnimeLoader />;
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
        className="flex flex-col xl:flex-row px-4 space-y-3 md:space-y-0 md:space-x-6"
      >
        {/* product leftSide Con */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          className="flex-1 xl:px-10"
        >
          {/* DISPLAY NAVIGATION */}
          <h2 className="my-6 max-xl:text-center text-sm text-texts overflow-hidden whitespace-nowrap text-ellipsis">
            <span className="hidden md:inline-block">
              {singleProduct.product.category}
            </span>{" "}
            <ChevronRight className="hidden md:inline-block" />
            <span className="hidden md:inline-block">
              {singleProduct.product.genres}
            </span>
            <ChevronRight className="hidden md:inline-block" />
            <span className="hidden md:inline-block">
              {singleProduct.product.seriesName}
            </span>
            <ChevronRight className="hidden md:inline-block" />
            <span className="text-accent font-bold">
              {singleProduct.product.title}
            </span>
          </h2>
          <img
            className="mx-auto px-8 h-[60vh]  rounded-lg"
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
          className="flex-1 xl:px-10 space-y-3"
        >
          <h2 className="mt-6 text-base text-texts dark:text-white font-bold">
            {singleProduct.product.seriesName}
          </h2>
          <h3 className="text-2xl text-primaryColor font-bold">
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
              <span className="line-through text-texts/60 dark:text-white/60">
                {singleProduct.product.sellers[0].price.toFixed(2)}
              </span>
              <span className="text-secondaryColor text-lg font-bold">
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
            <span className="text-accent font-semibold">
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
            <h3 className="text-lg font-semibold text-texts dark:text-white">
              Descripton:-
            </h3>
            <p className="text-sm font-semibold text-texts/60 dark:text-white/60">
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
            <h3 className="font-semibold text-accent">
              Vol: <span className="">{singleProduct.product.vol}</span>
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
            className="flex items-center justify-evenly font-bold space-x-4 sticky bottom-0 right-0 bg-[#f9fafb] dark:bg-black w-full py-2"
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
              className="py-2 w-[50%] text-primaryColor bg-white/25 dark:bg-black/25 rounded-xl border border-gray-300 dark:border-black hover:bg-primaryColor dark:hover:bg-primaryColor active:bg-primaryColor/50 dark:active:bg-primaryColor/50  hover:text-white disabled:text-primaryColor disabled:bg-white backdrop-blur-md"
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
              className="py-2 w-[50%] text-secondaryColor bg-white/35 dark:bg-black/35 rounded-xl border border-gray-300 dark:border-black hover:bg-secondaryColor dark:hover:bg-secondaryColor hover:text-white active:bg-secondaryColor/60 dark:active:bg-secondaryColor/60 disabled:text-secondaryColor disabled:bg-white"
            >
              {bagItemsArray?.includes(singleProduct.product._id)
                ? "In Bag"
                : "Add to Bag"}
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
            <span className="inline-block underline text-xs text-primaryColor font-semibold">
              Delivery Terms & Condition
            </span>
            <h3 className="my-2  text-texts/60 font-bold">
              Secure your payment guarantee.
            </h3>
            {/* payment logos */}
            <div className="flex items-center space-x-4 justify-start">
              <img
                className="h-[2rem] bg-texts/20 dark:bg-black/50 px-3 rounded-md backdrop:blur-md"
                src="https://img.icons8.com/?size=100&id=13608&format=png&color=000000"
                alt="visa"
              />
              <img
                className="h-[2rem] bg-texts/20 dark:bg-black/50 px-3 rounded-md backdrop:blur-md"
                src="https://cdn.iconscout.com/icon/free/png-256/free-mastercard-25-675722.png?f=webp&w=128"
                alt="masterCard"
              />
              <img
                className="h-[2rem] bg-texts/20 dark:bg-black/50 px-3 rounded-md backdrop:blur-md"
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
            className="border text-texts/60 dark:text-white/60 border-texts/60 dark:border-black/50 p-3 space-y-4 rounded-md"
          >
            <h3 className="flex text-texts dark:text-white items-center space-x-2">
              <CalendarSync className="inline-block" />{" "}
              <span className="font-semibold">Return</span>
            </h3>
            <hr className="border-texts dark:border-black/50 rotate-180" />
            <p className="text-xs font-semibold">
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
          <h2 className="my-2 text-primaryColor text-2xl font-bold">
            Similer Series <ChevronDown className="inline-block" />
          </h2>
          <div className="mb-10">
            <ScrollableAutoCards items={similerProducts.products} />
          </div>
        </motion.section>
      )}
    </main>
  );
};

export default ProductDetailsPage;
