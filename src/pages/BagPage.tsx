import BagCards from "../Compunents/BagCards";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";
import {
  addManyToSelectedBagItems,
  clearSelectedBagItems,
  removeFromSelectedBagItems,
  updateSelectedBagProductQty,
} from "../Features/selectedBagItems/selectedBagItemsSlice";
import { useAppDispatch, useAppSelector } from "../App/hooks";
import BagSummary from "../Compunents/BagSummary";
import { motion } from "motion/react";
import { useAuth, useUser } from "@clerk/clerk-react";
import {
  backendApi,
  useGetBagProductsQuery,
} from "../services/backendProducts";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import AnimeLoader from "./LoadingPage";
import { skipToken } from "@reduxjs/toolkit/query";

const BagPage = () => {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();

  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      if (isLoaded && user) {
        const token = await getToken();
        setToken(token);
      }
    };

    fetchToken();
  }, [isLoaded, user, getToken]);

  const userBagItems = (user?.unsafeMetadata?.bagitems as IUserBagObj[]) || [];

  const { data, isLoading } = useGetBagProductsQuery(token ? token : skipToken);

  const selectedBagItems = useAppSelector((state) => state.selectedBagItems);
  const dispatch = useAppDispatch();

  const handleRemoveFromBag = useCallback(
    async (productId: string) => {
      if (!isLoaded) return;
      if (!token) return;

      try {
        const filterBagItemsArray = userBagItems.filter(
          (obj) => obj.id !== productId
        );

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
              token,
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
    [isLoaded, token, user, dispatch]
  );

  const handleQtyChange = useCallback(
    async (productId: string, newQty: number) => {
      if (!isLoaded || !token) return;
      const prevQty = Number(
        (user?.unsafeMetadata?.bagitems as IUserBagObj[])?.find(
          (item) => item.id === productId
        )?.qty
      );

      dispatch(
        backendApi.util.updateQueryData("getBagProducts", token, (draft) => {
          draft.bagProducts = draft.bagProducts?.map((obj) =>
            obj._id === productId ? { ...obj, orderQty: newQty } : obj
          );
        })
      );
      dispatch(updateSelectedBagProductQty({ productId, newQty }));

      try {
        const updatedBagItems = (
          user?.unsafeMetadata?.bagitems as IUserBagObj[]
        ).map((obj) =>
          obj.id === productId ? { id: obj.id, qty: newQty } : obj
        );

        const res = await user?.update({
          unsafeMetadata: {
            ...user.unsafeMetadata,
            bagitems: updatedBagItems,
          },
        });

        if (!res) throw new Error("Update failed");
      } catch (error) {
        toast.error("Failed to change the quantity. Reverting changes.");

        dispatch(
          backendApi.util.updateQueryData("getBagProducts", token, (draft) => {
            draft.bagProducts = draft.bagProducts?.map((obj) =>
              obj._id === productId ? { ...obj, orderQty: prevQty } : obj
            );
          })
        );
        dispatch(updateSelectedBagProductQty({ productId, newQty: prevQty }));
      }
    },
    [isLoaded, token, user, dispatch]
  );

  if (isLoading) return <AnimeLoader />;
  if (!data) return <p>no product </p>;

  console.log("im bagProducts", data?.bagProducts);
  console.log("im selectedBagItems", selectedBagItems.items);

  return (
    <main className=" md:py-6 px-1 md:px-4 xl:px-10 space-y-8">
      <h1 className="hidden md:block text-2xl text-primaryColor font-bold">
        SHOPPING BAG
      </h1>
      {/* main con */}
      <section className="xl:flex max-xl:space-y-2 xl:space-x-4">
        {/* leftSide con */}
        <section className="xl:w-[60%] bg-primaryColor rounded-lg p-4">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="text-white text-base font-semibold border-b border-gray-300 py-1"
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
              className="accent-secondaryColor h-4 w-4"
              checked={selectedBagItems?.items?.length > 0}
              onChange={(e) => {
                if (e.target.checked) {
                  dispatch(addManyToSelectedBagItems(data?.bagProducts || []));
                } else {
                  dispatch(clearSelectedBagItems());
                }
              }}
            />{" "}
            <span className="mx-4 font-semibold">
              {selectedBagItems?.items?.length}/{data?.bagProducts?.length}{" "}
              ITEMS SELECTED
            </span>
            <div className="ml-auto flex items-center text-xs font-semibold text-white/70">
              <button>REMOVE</button>
              <hr className="mx-2 border-t w-[1rem] border-white/70 rotate-90" />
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
                  handleQtyChange={handleQtyChange}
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
          <h2 className="text-xl text-primaryColor font-bold  ">
            Fan Favorites: Light Novels{" "}
          </h2>
          <ScrollableAutoCards items={data.lightNovel} />
        </section>
      )}

      {data && data?.manga && data?.manga?.length > 0 && (
        <section className="my-4">
          <h2 className="text-xl text-primaryColor font-bold  ">
            Fan Favorites: Mangas
          </h2>
          <ScrollableAutoCards items={data.manga} />
        </section>
      )}

      {data && data?.comics && data?.comics?.length > 0 && (
        <section className="my-4">
          <h2 className="text-xl text-primaryColor font-bold  ">
            Fan Favorites: Comics{" "}
          </h2>
          <ScrollableAutoCards items={data.comics} />
        </section>
      )}
    </main>
  );
};

export default BagPage;
