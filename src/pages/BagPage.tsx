import BagCards from "../Compunents/BagCards";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";
import {
  addManyToSelectedBagItems,
  clearSelectedBagItems,
  removeFromSelectedBagItems,
} from "../Features/selectedBagItems/selectedBagItemsSlice";
import { useAppDispatch, useAppSelector } from "../App/hooks";
import BagSummary from "../Compunents/BagSummary";
import { motion } from "motion/react";
import { useUser } from "@clerk/clerk-react";
import {
  backendApi,
  useGetBagProductsQuery,
} from "../services/backendProducts";
import { useCallback } from "react";
import toast from "react-hot-toast";
import AnimeLoader from "./LoadingPage";

const BagPage = () => {
  const { user, isLoaded } = useUser();
  const bagArray = (user?.unsafeMetadata?.bagitems as string[]) || [];
  const { data, isLoading } = useGetBagProductsQuery(bagArray.join(","), {
    skip: !isLoaded || bagArray?.length === 0,
  });
  const selectedBagItems = useAppSelector((state) => state.selectedBagItems);
  const dispatch = useAppDispatch();

  const handleRemoveFromBag = useCallback(
    async (productId: string) => {
      if (!isLoaded) return;

      try {
        const prevKey = bagArray.join(",");
        const filterBagItemsArray = bagArray.filter((id) => id !== productId);

        const res = await user?.update({
          unsafeMetadata: {
            ...user.unsafeMetadata,
            bagitems: filterBagItemsArray,
          },
        });

        if (res) {
          dispatch(
            backendApi.util.updateQueryData(
              "getBagProducts",
              prevKey,
              (draft) => {
                draft.bagProducts = draft.bagProducts?.filter(
                  (p) => p._id !== productId
                );
              }
            )
          );

          dispatch(removeFromSelectedBagItems(productId));

          toast.success("removed from Bag");
        }
      } catch (error: any) {
        if (error.errors && Array.isArray(error.errors)) {
          error.errors.forEach((err: any) => {
            toast.error(err.message || "Something went wrong");
          });
        } else {
          toast.error(error.message || "Unexpected error occurred");
        }
      }
    },
    [isLoaded, isLoading, user, bagArray, dispatch]
  );

  if (isLoading) return <AnimeLoader />;
  if (!data) return <p>no product </p>;

  return (
    <main className="py-6 px-4 xl:px-10 space-y-8">
      <h1 className="hidden md:block text-2xl text-violet-800 font-bold">
        SHOPPING BAG
      </h1>
      {/* main con */}
      <section className="xl:flex max-xl:space-y-2 xl:space-x-4">
        {/* leftSide con */}
        <section className="xl:w-[60%]  bg-violet-600 dark:bg-violet-800 rounded-lg p-4">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="text-white text-base font-semibold border-b border-gray-300 dark:border-gray-500 py-1"
          >
            Your Products :-
          </motion.h2>
          {/* filters bag items */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="flex items-center p-2 text-white"
          >
            <input
              type="checkbox"
              className="accent-violet-800 dark:accent-violet-600 h-4 w-4"
              checked={selectedBagItems.items.length > 0}
              onChange={(e) => {
                if (e.target.checked) {
                  dispatch(
                    addManyToSelectedBagItems([...(data?.bagProducts ?? [])])
                  );
                } else {
                  dispatch(clearSelectedBagItems());
                }
              }}
            />{" "}
            <span className="mx-4 font-semibold">
              {selectedBagItems?.items?.length}/{data?.bagProducts?.length}{" "}
              ITEMS SELECTED
            </span>
            <div className="ml-auto flex items-center text-xs font-semibold text-violet-200 dark:via-violet-300">
              <button>REMOVE</button>
              <hr className="mx-2 border-t w-[1rem] border-gray-400 rotate-90" />
              <button>MOVE TO WISHLIST</button>
            </div>
          </motion.section>
          {/* display products */}
          <section className="w-full space-y-4">
            {data.bagProducts &&
              data?.bagProducts?.length > 0 &&
              data?.bagProducts.map((obj, i) => (
                <BagCards
                  key={i}
                  product={obj}
                  handleRemoveFromBag={handleRemoveFromBag}
                />
              ))}
          </section>
        </section>
        {/* rightSide con */}
        <BagSummary />
      </section>
      {/* best selling products */}
      {data && data?.lightNovel && data?.lightNovel?.length > 0 && (
        <section className="my-6">
          <h2 className="text-xl text-violet-800 font-bold  ">
            Fan Favorites: Light Novels{" "}
          </h2>
          <ScrollableAutoCards items={data.lightNovel} />
        </section>
      )}

      {data && data?.manga && data?.manga?.length > 0 && (
        <section className="my-4">
          <h2 className="text-xl text-violet-800 font-bold  ">
            Fan Favorites: Mangas
          </h2>
          <ScrollableAutoCards items={data.manga} />
        </section>
      )}

      {data && data?.comics && data?.comics?.length > 0 && (
        <section className="my-4">
          <h2 className="text-xl text-violet-800 font-bold  ">
            Fan Favorites: Comics{" "}
          </h2>
          <ScrollableAutoCards items={data.comics} />
        </section>
      )}
    </main>
  );
};

export default BagPage;
