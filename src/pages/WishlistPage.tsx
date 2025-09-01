import { useCallback, useEffect, useMemo, useState } from "react";
import WishListCards from "../Compunents/WishListCards";
import { motion } from "motion/react";
import {
  backendApi,
  useGetWishListProductQuery,
} from "../services/backendProducts";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router";
import { useAppDispatch } from "../App/hooks";
import toast from "react-hot-toast";

const WishlistPage = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const wishlistArray = (user?.unsafeMetadata?.wishlist as string[]) ?? [];
  const bagItemsArray = (user?.unsafeMetadata.bagitems as string[]) ?? [];

  const { data, isLoading } = useGetWishListProductQuery(
    (user?.unsafeMetadata?.wishlist as string[])?.join(","),
    {
      skip: !isLoaded || wishlistArray?.length === 0,
    }
  );

  const [filterBtnValue, setFilterBtnValue] = useState<
    "All" | "light-novel" | "manga" | "comics"
  >("All");
  const [isremoving, setIsRemoving] = useState<boolean>(false);

  const filteredProducts = useMemo(() => {
    return filterBtnValue === "All"
      ? data?.products
      : data?.products?.filter(
          (obj) =>
            obj.category.trim().toLowerCase() ===
            filterBtnValue.trim().toLowerCase()
        );
  }, [filterBtnValue, data?.products, data]);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleRemoveFromWishlist = useCallback(
    async (productId: string) => {
      if (!isLoaded) return;
      if (!user) {
        return navigate("/login", {
          state: { pathName: location.pathname.toString() },
          replace: true,
        });
      }
      if (isremoving) return;

      setIsRemoving(true);

      try {
        const filterWishListArray = wishlistArray.filter(
          (id) => id !== productId
        );

        const res = await user?.update({
          unsafeMetadata: {
            ...user.unsafeMetadata,
            wishlist: filterWishListArray,
          },
        });

        if (res) {
          dispatch(
            backendApi.util.updateQueryData(
              "getWishListProduct",
              wishlistArray.join(","),
              (draft) => {
                draft.products = draft.products?.filter(
                  (p) => p._id !== productId
                );
              }
            )
          );

          toast.success("removed from wishlist");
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
        setIsRemoving(false);
      }
    },
    [isLoaded, isLoading, isremoving, user, wishlistArray, dispatch]
  );

  const handleMoveToBag = useCallback(
    async (productId: string) => {
      if (!isLoaded) return;
      if (!user) {
        return navigate("/login", {
          state: { pathName: location.pathname.toString() },
          replace: true,
        });
      }
      if (isremoving) return;

      setIsRemoving(true);

      try {
        const newWishList = wishlistArray.filter((id) => id !== productId);
        const res = await user?.update({
          unsafeMetadata: {
            ...user.unsafeMetadata,
            wishlist: newWishList,
            bagitems:
              bagItemsArray.length > 0
                ? [...bagItemsArray, productId]
                : [productId],
          },
        });

        if (res) {
          dispatch(
            backendApi.util.updateQueryData(
              "getWishListProduct",
              wishlistArray.join(","),
              (draft) => {
                draft.products = draft.products?.filter(
                  (p) => p._id !== productId
                );
              }
            )
          );

          toast.success("Added to the bag");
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
    },
    [
      isLoaded,
      isLoading,
      isremoving,
      bagItemsArray,
      user,
      wishlistArray,
      dispatch,
      handleRemoveFromWishlist,
    ]
  );

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate("/login", {
        state: { pathName: location.pathname.toString() },
        replace: true,
      });
    }
  }, [isLoaded, user, navigate]);

  if (isLoading) return <p>loading</p>;

  return (
    <motion.main
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeIn" }}
      className="py-6 px-10 space-y-4"
    >
      <motion.h1
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeIn" }}
        className="text-xl text-center sm:text-left text-primaryColor font-bold"
      >
        YOUR WISHLIST
      </motion.h1>
      {/* filter Con */}
      <motion.section
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.7,
          ease: "easeIn",
        }}
        className="space-x-3 whitespace-nowrap font-semibold text-texts dark:text-white flex items-center"
      >
        filter :-
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`ml-2 text-sm font-normal p-2 rounded-full  backdrop-blur-sm ${
            filterBtnValue === "light-novel"
              ? "bg-primaryColor text-white"
              : " bg-white/25 border border-gray-400 hover:bg-primaryColor hover:text-white active:bg-primaryColor/20 hover:border-primaryColor"
          }`}
          disabled={filterBtnValue === "light-novel"}
          onClick={() => setFilterBtnValue("light-novel")}
        >
          Light Novels
        </motion.button>
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`text-sm font-normal p-2 rounded-full backdrop-blur-sm ${
            filterBtnValue === "manga"
              ? "bg-primaryColor text-white"
              : " bg-white/25 border border-gray-400 hover:bg-primaryColor hover:text-white active:bg-primaryColor/20 hover:border-primaryColor"
          }`}
          disabled={filterBtnValue === "manga"}
          onClick={() => setFilterBtnValue("manga")}
        >
          Manga
        </motion.button>
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`text-sm font-normal p-2 rounded-full backdrop-blur-sm ${
            filterBtnValue === "comics"
              ? "bg-primaryColor text-white"
              : " bg-white/25 border border-gray-400 hover:bg-primaryColor hover:text-white active:bg-primaryColor/20 hover:border-primaryColor"
          }`}
          disabled={filterBtnValue === "comics"}
          onClick={() => setFilterBtnValue("comics")}
        >
          comics
        </motion.button>
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`text-sm font-normal p-2 rounded-full backdrop-blur-sm ${
            filterBtnValue === "All"
              ? "bg-primaryColor text-white"
              : " bg-white/25 border border-gray-400 hover:bg-primaryColor hover:text-white active:bg-primaryColor/20 hover:border-primaryColor"
          }`}
          disabled={filterBtnValue === "All"}
          onClick={() => setFilterBtnValue("All")}
        >
          All
        </motion.button>
      </motion.section>
      {/* display product cards */}
      <section className="py-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts &&
          filteredProducts?.length > 0 &&
          filteredProducts?.map((obj, i) => (
            <WishListCards
              key={i}
              product={obj}
              bagItems={bagItemsArray}
              removeFormWishlist={handleRemoveFromWishlist}
              handleMoveToBag={handleMoveToBag}
            />
          ))}
      </section>
    </motion.main>
  );
};

export default WishlistPage;
