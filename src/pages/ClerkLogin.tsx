import { useState } from "react";
import { useSignIn, useUser } from "@clerk/clerk-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useLocation, useNavigate } from "react-router";
import TranspAuthBtn from "../Compunents/TransAuthBtn";
import { Toaster, toast } from "react-hot-toast";
import { motion } from "motion/react";
import AnimeLoader from "./LoadingPage";

const ClerkLogin = () => {
  const { isLoaded, signIn, setActive } = useSignIn();
  const { isSignedIn } = useUser();
  const [btnStatus, setBtnStatus] = useState<boolean>(false);
  const [steps, setSteps] = useState<"logIn" | "verify">("logIn");
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.pathName || "/";

  if (!isLoaded) {
    return <AnimeLoader />;
  }
  if (isSignedIn) {
    navigate(from, { replace: true });
  }

  return (
    <main className="bg-cover bg-[url('https://cdn.wallpapersafari.com/23/30/dIEcBw.jpg')] h-full">
      {steps === "logIn" && (
        <Formik
          initialValues={{
            email: "",
          }}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            if (!isLoaded) return;
            try {
              if (btnStatus) return;
              setBtnStatus(true);
              const res = await signIn.create({
                identifier: values.email,
                strategy: "email_code",
              });

              if (res.status === "needs_first_factor") {
                setSteps("verify");
                resetForm();
              }
            } catch (error: any) {
              if (error.errors && Array.isArray(error.errors)) {
                const err = error.errors[0];

                if (err.code === "form_identifier_not_found") {
                  navigate("/signup", {
                    state: { signup: "Account Not Found" },
                  });
                  return;
                }

                error.errors.forEach((err: any) => {
                  toast.error(err.message || "Something went wrong");
                });
              } else {
                toast.error(error.message || "Unexpected error occurred");
              }
            } finally {
              setSubmitting(false);
              setBtnStatus(false);
            }
          }}
        >
          {({}) => (
            <section className="bg-black/70 rounded-lg h-full flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ease: "easeIn" }}
                className=" sm:w-[40dvw] p-4 bg-black/50 backdrop-blur-sm text-white rounded-2xl"
              >
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: "easeIn" }}
                  className="my-2 text-center font-semibold text-3xl text-violet-800"
                >
                  Welcome Back
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, ease: "easeIn" }}
                  className="text-center text-gray-400 font-medium"
                >
                  Login with
                </motion.p>
                {/* auth buttons */}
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
                {/* sepreter */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5, ease: "easeIn" }}
                  className="mx-auto my-1 flex items-center justify-center space-x-2"
                >
                  <hr className="border-t w-[35%]  border-gray-400" />
                  <span className="text-sm text-gray-400 font-medium">or</span>
                  <hr className="border-t w-[35%]  border-gray-400" />
                </motion.div>
                <Form>
                  {/* email */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9, duration: 0.5, ease: "easeIn" }}
                    className="z-10 mx-auto w-max my-2"
                  >
                    <ErrorMessage name="email" component="p" />

                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-violet-500"
                    >
                      E-Mail *
                    </label>
                    <Field
                      id="email"
                      className="mx-auto h-[2.2rem] w-[18rem] px-2 block bg-black/20 outline-none border border-gray-500 rounded-lg"
                      name="email"
                      type="email"
                      placeholder="enter your email"
                    />
                  </motion.div>
                  {/* sumit button */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, ease: "easeIn" }}
                    className="mx-auto my-4 w-max flex items-center text-nowrap space-x-2"
                  >
                    <button
                      className="mx-auto p-2 rounded-lg bg-violet-950 text-base font-sans hover:bg-violet-800 active:bg-violet-950"
                      type="submit"
                    >
                      LogIn
                    </button>
                    <span className="text-xs">
                      click here to{" "}
                      <Link
                        to={"/signup"}
                        className="text-sm p-1 font-medium text-violet-500 underline"
                      >
                        SignUp
                      </Link>
                    </span>
                  </motion.div>
                </Form>
              </motion.div>
            </section>
          )}
        </Formik>
      )}
      {steps === "verify" && (
        <Formik
          initialValues={{
            code: "",
          }}
          onSubmit={async (values, { setSubmitting }) => {
            if (!isLoaded) return;
            try {
              if (btnStatus) return;
              setBtnStatus(true);
              const res = await signIn.attemptFirstFactor({
                strategy: "email_code",
                code: values.code,
              });

              if (res.status === "complete") {
                await setActive({ session: res.createdSessionId });
              } else {
                toast.error(JSON.stringify(res, null, 2));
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
              setSubmitting(false);
              setBtnStatus(false);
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
                    disabled={btnStatus}
                  >
                    {btnStatus ? "Verifying..." : "Verify OTP"}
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

export default ClerkLogin;
