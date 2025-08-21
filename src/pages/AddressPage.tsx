import { useState } from "react";
import { motion } from "motion/react";
import AddressForm from "../Compunents/AddressForm";
import BagSummary from "../Compunents/BagSummary";
import AddressCard from "../Compunents/addressCard";
import { Toaster } from "react-hot-toast";

const AddressPage = () => {
  // handle priceDetails
  const [mockUser, setMockUser] = useState(false);

  const mockAddress = {
    name: "Sandip Roy",
    label: "HOME" as const,
    address: "Bidhanpally, Durgapur Steel Project",
    city: "Durgapur",
    state: "West Bengal",
    pincode: "713203",
    mobile: "7047731360",
    codAvailable: true,
    selected: true,
    onEdit: () => alert("Edit address clicked"),
    onRemove: () => alert("Remove address clicked"),
  };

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
        {mockUser ? (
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
            >
              <AddressCard {...mockAddress} />
            </motion.div>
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
