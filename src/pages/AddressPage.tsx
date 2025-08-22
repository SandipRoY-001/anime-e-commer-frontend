import { motion } from "motion/react";
import AddressForm from "../Compunents/AddressForm";
import BagSummary from "../Compunents/BagSummary";
import AddressCard from "../Compunents/addressCard";
import toast, { Toaster } from "react-hot-toast";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../App/hooks";
import { setUserOrderAddress } from "../Features/orderAddressSlice";

const AddressPage = () => {
  const { user, isLoaded } = useUser();
  const dispatch = useAppDispatch();
  const userOrderAddress = useAppSelector(
    (state) => state.userOrderAddress.items
  );
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [addAddress, setAddAddress] = useState<boolean>(false);

  useEffect(() => {
    if (!isLoaded) return;
    if (user && (user.unsafeMetadata.address as IuserAddress[])?.length > 0) {
      dispatch(
        setUserOrderAddress((user.unsafeMetadata.address as IuserAddress[])[0])
      );
    }
  }, [isLoaded, user]);

  const handleRemoveUserAddress = useCallback(
    async (address: IuserAddress) => {
      if (!isLoaded) return;
      if (isUpdating) return;

      setIsUpdating(true);

      try {
        const addresses =
          (user?.unsafeMetadata.address as IuserAddress[]) || [];

        const filteredAddresses = addresses.filter(
          (obj) => obj.id !== address.id
        );

        if (addresses.length === filteredAddresses.length) {
          return toast.error("Failed to remove: address not found");
        }

        const newUser = await user?.update({
          unsafeMetadata: {
            ...user.unsafeMetadata,
            address: filteredAddresses,
          },
        });

        if (newUser) {
          dispatch(
            setUserOrderAddress(
              (newUser?.unsafeMetadata?.address as IuserAddress[])[0]
            )
          );
          toast.success("Address removed successfully");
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
        setIsUpdating(false);
      }
    },
    [isLoaded, isUpdating, user, dispatch]
  );

  if (!isLoaded) return <p>loading...</p>;
  console.log("im user order address", userOrderAddress);

  return (
    <main className="py-6 px-4 xl:px-10 space-y-4">
      <Toaster />
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="hidden md:block text-2xl text-violet-800 font-bold"
      >
        Address
      </motion.h1>
      {/* main con */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="xl:flex max-xl:space-y-2 xl:space-x-4"
      >
        {/* leftSide con */}
        {(user?.unsafeMetadata?.address as IuserAddress[])?.length > 0 ? (
          <motion.section
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="xl:w-[60%] border border-gray-300 dark:border-gray-500 bg-violet-600 dark:bg-violet-800  rounded-lg p-4"
          >
            {/* heading */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex items-center justify-between text-white border-b border-gray-300 dark:border-gray-500 py-1"
            >
              <h1 className="text-base font-semibold">
                Select Delivery Address
              </h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="outline-none p-2 border border-violet-600 text-xs font-semibold rounded-md"
                onClick={() => setAddAddress(true)}
              >
                ADD ADDRESS
              </motion.button>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="my-4 text-xs text-violet-200 font-semibold"
            >
              YOUR ADDRESS
            </motion.h2>

            {/* address list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="space-y-2"
            >
              {userOrderAddress?.id &&
                (user?.unsafeMetadata.address as IuserAddress[]).map(
                  (obj, i) => (
                    <AddressCard
                      key={i}
                      address={obj as IuserAddress}
                      defaultUserAddressId={userOrderAddress?.id}
                      removeUser={handleRemoveUserAddress}
                      isUpdating={isUpdating}
                    />
                  )
                )}
            </motion.div>
            {/* add address from */}
            {addAddress && (
              <div className="absolute top-16 right-0 h-max w-full grid bg-black/50 backdrop:blur-md">
                <AddressForm setClose={setAddAddress} />
              </div>
            )}
          </motion.section>
        ) : (
          <AddressForm />
        )}

        {/* rightSide con */}
        <BagSummary />
      </motion.section>
    </main>
  );
};

export default AddressPage;
