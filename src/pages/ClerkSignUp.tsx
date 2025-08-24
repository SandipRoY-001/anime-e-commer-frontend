import { useSignUp, useUser } from "@clerk/clerk-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useLocation, useNavigate } from "react-router";
import TranspAuthBtn from "../Compunents/TransAuthBtn";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "motion/react";
import AnimeLoader from "./LoadingPage";

const ClerkSignUp = () => {
  const { isLoaded, setActive, signUp } = useSignUp();
  const { isSignedIn } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location);

  const [steps, setSteps] = useState<"signUp" | "verify">("signUp");
  const [buttonStatus, setButtonStatus] = useState<boolean>(false);

  if (!isLoaded) {
    return <AnimeLoader />;
  }
  if (isSignedIn) {
    navigate("/");
  }

  return (
    <main className="bg-cover bg-[url('https://cdn.wallpapersafari.com/23/30/dIEcBw.jpg')] h-full">
      <Toaster />
      {/* SIGNUP HTML */}
      {steps === "signUp" && (
        <Formik
          initialValues={{
            email: "",
            userName: "",
            phoneNumber: "",
          }}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            if (!isLoaded) return;
            try {
              if (buttonStatus) return;
              setButtonStatus(true);
              // to create user in clerk
              await signUp.create({
                emailAddress: values.email,
                username: values.userName.replace(/\s+/g, ""),
                unsafeMetadata: {
                  phoneNumber: `+91${values.phoneNumber}`,
                  role: "user",
                },
              });
              // email verification after user created
              await signUp.prepareEmailAddressVerification({
                strategy: "email_code",
              });
              resetForm();
              setSteps("verify");
            } catch (error: any) {
              if (error?.errors && Array.isArray(error.errors)) {
                error.errors.forEach((err: any) => {
                  toast.error(err.message || "Something went wrong");
                });
              } else {
                toast.error(error?.message || "Unexpected error occurred");
              }
            } finally {
              setButtonStatus(false);
              setSubmitting(false);
            }
          }}
        >
          {() => (
            <section className="bg-black/70 rounded-lg h-full w-full flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ease: "easeIn" }}
                className="py-4 px-14 bg-black/50 backdrop-blur-sm text-white rounded-2xl"
              >
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ease: "easeIn" }}
                  className="my-2 text-center font-semibold text-3xl text-violet-800"
                >
                  Every Hero Has a Beginning!
                </motion.h1>
                {location?.state?.signup && (
                  <motion.p
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, ease: "easeIn" }}
                    className="my-2 text-center text-sm font-semibold text-red-500"
                  >
                    {location.state.signup}
                  </motion.p>
                )}
                <motion.p
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, ease: "easeIn" }}
                  className="text-center text-gray-400 font-medium"
                >
                  SignUp with
                </motion.p>
                {/* AuthButtons */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5, ease: "easeIn" }}
                  className="my-2 mx-auto w-1/2 flex justify-evenly space-x-4 h-[3rem] py-1"
                >
                  <TranspAuthBtn
                    imgUrl="https://img.icons8.com/?size=100&id=V5cGWnc9R4xj&format=png&color=000000"
                    alt="google"
                  />
                  <TranspAuthBtn
                    imgUrl="https://img.icons8.com/?size=100&id=ZS86z3goveDT&format=png&color=000000"
                    alt="iphone"
                  />
                  <TranspAuthBtn
                    imgUrl="https://img.icons8.com/?size=100&id=uLWV5A9vXIPu&format=png&color=000000"
                    alt="facebook"
                  />
                </motion.div>
                {/* sapretor */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5, ease: "easeIn" }}
                  className="mx-auto my-4 flex items-center justify-center space-x-2"
                >
                  <hr className="border-t w-[40%]  border-gray-400" />
                  <span className="text-sm text-gray-400 font-medium">or</span>
                  <hr className="border-t w-[40%]  border-gray-400" />
                </motion.div>
                <Form className="">
                  {/* Gmail */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9, duration: 0.5, ease: "easeIn" }}
                    className="mx-auto w-full my-1"
                  >
                    <ErrorMessage name="email" component="p" />{" "}
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-violet-500"
                    >
                      E-Mail *
                    </label>
                    <Field
                      id="email"
                      className="mx-auto h-[2rem] w-full px-2 block bg-black/20 outline-none border border-gray-500 rounded-lg"
                      name="email"
                      type="email"
                    />
                  </motion.div>
                  <div className="mx-auto flex items-center  w-full">
                    {/* username */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.9, duration: 0.5, ease: "easeIn" }}
                      className="mx-auto w-max my-4"
                    >
                      <ErrorMessage name="userName" component="p" />{" "}
                      <label
                        htmlFor="userName"
                        className="text-sm font-medium text-violet-500"
                      >
                        User Name *
                      </label>
                      <Field
                        id="userName"
                        className="mx-auto h-[2rem] px-2 block bg-black/20 outline-none border border-gray-500 rounded-lg"
                        name="userName"
                        type="text"
                      />
                    </motion.div>
                    {/* phoneNumber */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.9, duration: 0.5, ease: "easeIn" }}
                      className="z-10 mx-auto w-max my-4"
                    >
                      <ErrorMessage name="phoneNumber" component="p" />

                      <label
                        htmlFor="phoneNumber"
                        className="text-sm font-medium text-violet-500"
                      >
                        Phone Number *
                      </label>
                      <Field
                        id="phoneNumber"
                        className="mx-auto h-[2rem] px-2 block bg-black/20 outline-none border border-gray-500 rounded-lg"
                        name="phoneNumber"
                        type="tel"
                      />
                    </motion.div>
                  </div>

                  {/* submit button */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, ease: "easeIn" }}
                    className="mx-auto w-max flex items-center text-nowrap space-x-2"
                  >
                    <button
                      className="mx-auto p-2 rounded-lg bg-violet-950 text-base font-sans hover:bg-violet-800 active:bg-violet-950"
                      type="submit"
                      disabled={buttonStatus}
                    >
                      {buttonStatus ? "Creating..." : "SignUp"}
                    </button>
                    <span className="text-xs">
                      click here to{" "}
                      <Link
                        to={"/Login"}
                        className="text-sm p-1 font-medium text-violet-500 underline"
                      >
                        LogIn
                      </Link>
                    </span>
                  </motion.div>
                </Form>
              </motion.div>
            </section>
          )}
        </Formik>
      )}
      {/* VERIFY SIGNUP HTML */}

      {steps === "verify" && (
        <Formik
          initialValues={{
            code: "",
          }}
          onSubmit={async (values, { setSubmitting }) => {
            if (!isLoaded) return;
            try {
              if (buttonStatus) return;
              setButtonStatus(true);

              const signUpAttempt =
                await signUp.attemptEmailAddressVerification({
                  code: values.code,
                });

              if (signUpAttempt.status === "complete") {
                await setActive({ session: signUpAttempt.createdSessionId });
                toast.success("Verified successfully");
                navigate("/");
              } else {
                toast.error(JSON.stringify(signUpAttempt, null, 2));
              }
            } catch (error: any) {
              if (error?.errors && Array.isArray(error.errors)) {
                error.errors.forEach((err: any) => {
                  toast.error(err.message || "Something went wrong");
                });
              } else {
                toast.error(error?.message || "Unexpected error occurred");
              }
            } finally {
              setButtonStatus(false);
              setSubmitting(false);
            }
          }}
        >
          {() => (
            <section className="bg-black/70 rounded-lg h-full w-full flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ease: "easeIn" }}
                className=" w-full lg:w-[40dvw] p-4 bg-black/50 backdrop-blur-sm text-white rounded-2xl"
              >
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeIn" }}
                  className="my-2 text-center text-2xl font-semibold text-violet-800"
                >
                  Email Verification
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3, ease: "easeIn" }}
                  className="my-4 text-center text-gray-400 font-medium"
                >
                  Enter the Code We Sent to your E-mail
                </motion.p>
                <Form className="">
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5, ease: "easeIn" }}
                  >
                    <ErrorMessage name="code" />
                    <Field
                      name="code"
                      type="text"
                      className="mx-auto h-[2rem] px-2 block bg-black/20 outline-none border border-gray-500 rounded-lg"
                    />
                  </motion.div>

                  {/* submit button */}
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, ease: "easeIn" }}
                    className="mx-auto my-4 block p-2 rounded-lg bg-violet-950 text-base font-sans hover:bg-violet-800 active:bg-violet-950"
                    type="submit"
                    disabled={buttonStatus}
                  >
                    {buttonStatus ? "Verifying..." : "Verify OTP"}
                  </motion.button>
                </Form>
              </motion.div>
            </section>
          )}
        </Formik>
      )}
    </main>
  );
};

export default ClerkSignUp;
