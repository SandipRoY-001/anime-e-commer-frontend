import { useState } from "react";
import { useSignIn, useUser } from "@clerk/clerk-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router";
import TranspAuthBtn from "../Compunents/TranspAuthBtn";
import { Toaster, toast } from "react-hot-toast";

const ClerkLogin = () => {
  const { isLoaded, signIn, setActive } = useSignIn();
  const { isSignedIn } = useUser();
  const [pendingSignInID, setPendingSignInID] = useState<string>("");
  const [btnStatus, setBtnStatus] = useState<boolean>(false);
  const [steps, setSteps] = useState<"logIn" | "verify">("logIn");
  const navigate = useNavigate();

  if (!isLoaded) {
    return null;
  }
  if (isSignedIn) {
    navigate("/");
  }

  return (
    <main className="bg-cover bg-[url('https://cdn.wallpapersafari.com/23/30/dIEcBw.jpg')] h-full">
      <Toaster />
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
                console.log("res id", res.id);
                setPendingSignInID(res.id || "");
                setSteps("verify");
                resetForm();
              }
            } catch (error) {
              console.log("im error clerk", error);
            } finally {
              setSubmitting(false);
              setBtnStatus(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <section className="bg-black/70 rounded-lg h-full w-full flex items-center justify-center">
              <div className=" w-[40dvw] p-4 bg-black/50 backdrop-blur-sm text-white rounded-2xl">
                <h1 className="my-2 text-center font-medium text-3xl text-violet-600">
                  Welcome Back
                </h1>
                <p className="text-center text-gray-400 font-medium">
                  Login with
                </p>
                <div className="my-2 mx-auto w-1/2 flex justify-evenly space-x-4 h-[3rem] py-1">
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
                </div>
                <div className="mx-auto my-1 flex items-center justify-center space-x-2">
                  <hr className="border-t w-[35%]  border-gray-400" />
                  <span className="text-sm text-gray-400 font-medium">or</span>
                  <hr className="border-t w-[35%]  border-gray-400" />
                </div>
                <Form>
                  {/* email */}
                  <div className="z-10 mx-auto w-max my-2">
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
                  </div>
                  {/* sumit button */}
                  <div className="mx-auto my-4 w-max flex items-center text-nowrap space-x-2">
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
                  </div>
                </Form>
              </div>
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
            console.log("im values formik", values);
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
                navigate("/");
              } else {
                toast.error(JSON.stringify(res, null, 2));
              }
            } catch (err) {
              toast.error(JSON.stringify(err, null, 2));
            } finally {
              setSubmitting(false);
              setBtnStatus(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <section className="bg-black/70 rounded-lg h-full w-full flex items-center justify-center">
              <div className=" w-[40dvw] p-4 bg-black/50 backdrop-blur-sm text-white rounded-2xl">
                <h1 className="my-2 text-center font-medium text-3xl text-violet-600">
                  Verification Code
                </h1>
                <p className="my-4 text-center text-gray-400 font-medium">
                  We sended to your E-mail
                </p>
                <Form className="">
                  <ErrorMessage name="code" />
                  <Field
                    name="code"
                    type="text"
                    className="mx-auto h-[2rem] px-2 block bg-black/20 outline-none border border-gray-500 rounded-lg"
                  />
                  {/* submit button */}
                  <button
                    className="mx-auto my-4 block p-2 rounded-lg bg-violet-950 text-base font-sans hover:bg-violet-800 disabled:bg-violet-950 active:bg-violet-900"
                    type="submit"
                    disabled={btnStatus}
                  >
                    {btnStatus ? "Verifying..." : "Verify OTP"}
                  </button>
                </Form>
              </div>
            </section>
          )}
        </Formik>
      )}
    </main>
  );
};

export default ClerkLogin;
