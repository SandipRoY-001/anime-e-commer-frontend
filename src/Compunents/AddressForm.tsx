import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from "axios";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useUser } from "@clerk/clerk-react";
import { nanoid } from "@reduxjs/toolkit";
type Address = {
  name: string;
  mobile: string;
  pincode: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  addressType: string;
  defaultAddress: false;
};

//  Yup Validation Schema
const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Invalid mobile number")
    .required("Mobile no. required"),
  pincode: Yup.string()
    .matches(/^\d{6}$/, "Invalid Pin Code")
    .required("This is a mandatory field"),
  address: Yup.string().required("This is a mandatory field"),
  locality: Yup.string().required("This is a mandatory field"),
  city: Yup.string().required("This is a mandatory field"),
  state: Yup.string().required("This is a mandatory field"),
  addressType: Yup.string().required("This is a mandatory field"),
});

const AddressForm: React.FC<{
  setClose?: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ setClose }) => {
  const [localityList, setLocalityList] = useState<string[]>([]);
  const { user, isLoaded } = useUser();

  const handlePincodeBlur = async (
    e: React.FocusEvent<HTMLInputElement>,
    setFieldValue: any
  ) => {
    const pincode = e.target.value;

    if (/^\d{6}$/.test(pincode)) {
      try {
        const res = await axios.get<any[]>(
          `https://api.postalpincode.in/pincode/${pincode}`
        );
        const data = res.data[0];
        if (data.Status === "Success" && data.PostOffice) {
          const postOffice = data.PostOffice[0];
          setLocalityList(data.PostOffice.map((obj: any) => obj.Name));
          setFieldValue("state", postOffice.State);
          setFieldValue("city", postOffice.District);
        }
      } catch {
        toast.error("Error fetching pincode data");
        setFieldValue("state", "");
        setFieldValue("city", "");
      }
    }
  };

  if (!isLoaded) return <p>loading...</p>;
  return (
    <Formik
      initialValues={{
        name: "",
        mobile: "",
        pincode: "",
        address: "",
        locality: "",
        city: "",
        state: "",
        addressType: "Home",
        defaultAddress: false,
      }}
      validateOnChange={false}
      validateOnBlur={false}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm, setSubmitting }) => {
        if (!isLoaded || !user) return;

        const addresses = user.unsafeMetadata?.address as Address[] | undefined;

        try {
          const updatedUser = await user.update({
            unsafeMetadata: {
              ...user.unsafeMetadata,
              address: addresses
                ? [...addresses, { id: nanoid(), ...values }]
                : [{ id: nanoid(), ...values }],
            },
          });

          resetForm();
          setSubmitting(false);
          if (setClose) {
            setClose(false);
          }
          toast.success("Address added successfully ");
        } catch (err: any) {
          toast.error(
            err?.errors?.[0]?.message ?? err.message ?? "Failed to add address "
          );
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ values, setFieldValue }) => (
        <Form
          className="mx-auto border relative inset-0 z-40 border-gray-400 rounded-lg p-6 shadow-sm space-y-6 bg-primaryColor "
          aria-label="Address Form"
        >
          {/* Contact Section */}
          <motion.section
            aria-labelledby="contact-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <motion.h2
              id="contact-heading"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl font-bold border-b border-white pb-2 text-white"
            >
              Contact Details
            </motion.h2>

            {/* Name */}
            <motion.div
              className="relative mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Field
                id="name"
                name="name"
                type="text"
                placeholder=" "
                className="peer p-2 w-full text-white bg-white/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
              />
              <label
                htmlFor="name"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.name?.length > 0
                    ? "-top-5 text-xs font-semibold"
                    : "top-2.5"
                }`}
              >
                Name*
              </label>
              <ErrorMessage
                name="name"
                component="div"
                aria-live="polite"
                className="text-red-400 font-semibold text-sm mt-1"
              />
            </motion.div>

            {/* Mobile */}
            <motion.div
              className="relative mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Field
                id="mobile"
                name="mobile"
                type="tel"
                placeholder=" "
                className="peer p-2 w-full text-white bg-white/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
              />
              <label
                htmlFor="mobile"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.mobile?.length > 0
                    ? "-top-5 font-semibold text-xs"
                    : "top-2.5"
                }`}
              >
                Mobile No*
              </label>
              <ErrorMessage
                name="mobile"
                component="div"
                aria-live="polite"
                className="text-red-400 font-semibold text-sm mt-1"
              />
            </motion.div>
          </motion.section>

          {/* Address Section */}
          <motion.section
            aria-labelledby="address-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <motion.h2
              id="address-heading"
              className="text-lg font-semibold border-b border-white pb-2 text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              Address
            </motion.h2>

            {/* Pin Code */}
            <motion.div
              className="relative mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Field
                id="pincode"
                name="pincode"
                type="text"
                placeholder=" "
                className="peer p-2 w-full text-white bg-white/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
                onBlur={(e: any) => handlePincodeBlur(e, setFieldValue)}
              />
              <label
                htmlFor="pincode"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.pincode?.length > 0
                    ? "-top-5 font-semibold text-xs"
                    : "top-2.5"
                }`}
              >
                Pin Code*
              </label>
              <ErrorMessage
                name="pincode"
                component="div"
                aria-live="polite"
                className="text-red-400 font-semibold text-sm mt-1"
              />
            </motion.div>

            {/* Address */}
            <motion.div
              className="relative mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Field
                id="address"
                name="address"
                as="textarea"
                placeholder=""
                className="peer p-2 w-full text-white bg-white/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
              />
              <label
                htmlFor="address"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.address?.length > 0
                    ? "-top-5 font-semibold text-xs"
                    : "top-2.5"
                }`}
              >
                Address*
              </label>
              <ErrorMessage
                name="address"
                component="div"
                aria-live="polite"
                className="text-red-400 font-semibold text-sm mt-1"
              />
            </motion.div>

            {/* Locality */}
            <motion.div
              className="relative mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Field
                as="input"
                id="locality"
                name="locality"
                list="localityOptions"
                placeholder=" "
                className="peer p-2 w-full text-white bg-white/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
              />
              <label
                htmlFor="locality"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.locality?.length > 0
                    ? "-top-5 font-semibold text-xs"
                    : "top-2.5"
                }`}
              >
                Locality / Town*
              </label>

              <datalist id="localityOptions">
                {localityList.map((name, i) => (
                  <option key={i} value={name} />
                ))}
              </datalist>

              <ErrorMessage
                name="locality"
                component="div"
                aria-live="polite"
                className="text-red-400 font-semibold text-sm mt-1"
              />
            </motion.div>

            {/* City & State */}
            <motion.div
              className="flex gap-3 mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              {/* City */}
              <div className="relative flex-1">
                <Field
                  id="city"
                  name="city"
                  readOnly
                  placeholder=" "
                  value={values.city}
                  className="peer p-2 w-full text-white bg-white/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
                />
                <label
                  htmlFor="city"
                  className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                    values.city?.length > 0
                      ? "-top-5 font-semibold text-xs"
                      : "top-2.5"
                  }`}
                >
                  City / District*
                </label>
                <ErrorMessage
                  name="city"
                  component="div"
                  aria-live="polite"
                  className="text-red-400 font-semibold text-sm mt-1"
                />
              </div>

              {/* State */}
              <div className="relative flex-1">
                <Field
                  id="state"
                  name="state"
                  readOnly
                  placeholder=" "
                  value={values.state}
                  className="peer p-2 w-full text-white bg-white/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
                />
                <label
                  htmlFor="state"
                  className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                    values.state?.length > 0
                      ? "-top-5 font-semibold text-xs"
                      : "top-2.5"
                  }`}
                >
                  State*
                </label>
                <ErrorMessage
                  name="state"
                  component="div"
                  aria-live="polite"
                  className="text-red-400 font-semibold text-sm mt-1"
                />
              </div>
            </motion.div>
          </motion.section>

          {/* Address Type */}
          <motion.fieldset
            className="space-y-2"
            aria-labelledby="type-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
          >
            <legend
              id="type-heading"
              className="text-lg font-semibold border-b dark:border-gray-500 pb-2 text-white"
            >
              Address Type
            </legend>
            <div className="flex gap-6 text-sm font-semibold">
              <label className="flex items-center gap-2 text-gray-300">
                <Field
                  type="radio"
                  name="addressType"
                  value="Home"
                  className="accent-secondaryColor"
                />{" "}
                Home
              </label>
              <label className="flex items-center gap-2 text-gray-300">
                <Field
                  type="radio"
                  name="addressType"
                  value="Office"
                  className="accent-secondaryColor border-none outline-none"
                />{" "}
                Office
              </label>
            </div>
            <ErrorMessage
              name="addressType"
              component="div"
              aria-live="polite"
              className="text-red-400 font-semibold text-sm mt-1"
            />
          </motion.fieldset>

          {/* Default Checkbox */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
          >
            <label className="flex items-center gap-2 text-sm text-gray-300 font-semibold">
              <Field
                type="checkbox"
                name="defaultAddress"
                className="accent-secondaryColor h-4 w-4"
              />{" "}
              Make this my default address
            </label>
          </motion.div>

          {/* Submit */}
          {setClose ? (
            <div className="w-full grid grid-cols-2 gap-2">
              {" "}
              <button
                className="font-bold outline-none border-none w-full text-secondaryColor py-2 bg-white hover:bg-primaryColor hover:text-white active:bg-white active:text-secondaryColor rounded-md transition-colors"
                onClick={() => setClose(false)}
              >
                cancel
              </button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5, ease: "easeOut" }}
                type="submit"
                className="font-bold outline-none border-none w-full text-primaryColor py-2 bg-white hover:bg-primaryColor hover:text-white active:bg-white active:text-primaryColor rounded-md transition-colors"
              >
                Save Address
              </motion.button>
            </div>
          ) : (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5, ease: "easeOut" }}
              type="submit"
              className="outline-none border-none w-full text-primaryColor font-bold py-2 bg-white/80 hover:bg-white active:bg-primaryColor active:text-white rounded-md transition"
            >
              Save Address
            </motion.button>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default AddressForm;
