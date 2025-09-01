import { motion } from "framer-motion";
import React from "react";
import { useAppDispatch } from "../App/hooks";
import { setUserOrderAddress } from "../Features/orderAddressSlice";

interface IAddressCardProps {
  address: IuserAddress;
  defaultUserAddressId: string;
  removeUser: (address: IuserAddress) => void;
  isUpdating: boolean;
}

const AddressCard: React.FC<IAddressCardProps> = ({
  address,
  defaultUserAddressId,
  removeUser,
  isUpdating,
}) => {
  const dispatch = useAppDispatch();
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.02, boxShadow: "0px 8px 24px rgba(0,0,0,0.12)" }}
      className="border border-white/50 bg-white/40 backdrop-blur-sm rounded-md shadow-sm p-4 flex flex-col gap-2"
      aria-label={`${address.name} address card`}
    >
      {/* Radio button for selection */}
      <label className="flex items-center gap-2 cursor-pointer">
        <motion.input
          whileTap={{ scale: 0.9 }}
          type="radio"
          name="address"
          checked={address.id === defaultUserAddressId}
          onChange={(e) => {
            if (e.target.checked) {
              if (address.id !== defaultUserAddressId)
                dispatch(setUserOrderAddress(address));
            }
          }}
          className="accent-secondaryColor"
          aria-labelledby={`address-${address.name}`}
        />
        <h2 id={`address-${address.name}`} className="font-semibold text-texts">
          {address.name}
        </h2>
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-semibold bg-green-300 text-accent px-2 py-0.5 rounded-full uppercase"
        >
          {address.addressType}
        </motion.span>
      </label>

      {/* Address Info */}
      <motion.address
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="not-italic text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
      >
        {address.address}
        <br />
        {address.city}, {address.state} - {address.pincode}
      </motion.address>

      {/* Mobile */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-sm text-gray-800 dark:text-gray-200"
      >
        Mobile:{" "}
        <span className="text-secondaryColor font-bold">{address.mobile}</span>
      </motion.p>

      {/* COD Info */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-sm text-gray-600 dark:text-gray-400"
      >
        • Cash on Delivery available
      </motion.p>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex gap-3 mt-2"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          type="button"
          disabled={isUpdating}
          onClick={() => removeUser(address)}
          className=" text-sm font-semibold rounded-md py-1 px-2 border-none bg-white/80 text-texts active:text-white active:bg-primaryColor transition-colors duration-200"
        >
          Remove
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          type="button"
          onClick={() => {}}
          className=" text-sm font-semibold rounded-md py-1 px-2 border-none bg-white/80 text-texts active:text-white active:bg-primaryColor transition-colors duration-200"
        >
          Edit
        </motion.button>
      </motion.div>
    </motion.article>
  );
};

export default AddressCard;
