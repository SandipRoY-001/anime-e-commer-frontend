import { useSignUp, useUser } from "@clerk/clerk-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router";
import TranspAuthBtn from "../Compunents/TransAuthBtn";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const ClerkSignUp = () => {
  const { isLoaded, setActive, signUp } = useSignUp();
  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  const [steps, setSteps] = useState<"signUp" | "verify">("verify");
  const [buttonStatus, setButtonStatus] = useState<boolean>(false);

  if (!isLoaded) {
    return null;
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
              // email verification after user created if the user bypass the verifiction we have
              await signUp.prepareEmailAddressVerification({
                strategy: "email_code",
              });
              resetForm();
              setSteps("verify");
            } catch (err) {
              toast.error(JSON.stringify(err, null, 2));
            } finally {
              setButtonStatus(false);
              setSubmitting(false);
            }
          }}
        >
          {() => (
            <section className="bg-black/70 rounded-lg h-full w-full flex items-center justify-center">
              <div className="py-4 px-14 bg-black/50 backdrop-blur-sm text-white rounded-2xl">
                <h1 className="my-2 text-center font-medium text-3xl text-violet-600">
                  Every Hero Has a Beginning!
                </h1>
                <p className="text-center text-gray-400 font-medium">
                  SignUp with
                </p>
                {/* AuthButtons */}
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
                {/* sapretor */}
                <div className="mx-auto my-4 flex items-center justify-center space-x-2">
                  <hr className="border-t w-[40%]  border-gray-400" />
                  <span className="text-sm text-gray-400 font-medium">or</span>
                  <hr className="border-t w-[40%]  border-gray-400" />
                </div>
                <Form className="">
                  {/* Gmail */}
                  <div className="mx-auto w-full my-1">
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
                  </div>
                  <div className="mx-auto flex items-center  w-full">
                    {/* username */}
                    <div className="mx-auto w-max my-4">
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
                    </div>
                    {/* phoneNumber */}
                    <div className="z-10 mx-auto w-max my-4">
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
                    </div>
                  </div>

                  {/* submit button */}
                  <div className="mx-auto w-max flex items-center text-nowrap space-x-2">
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
                  </div>
                </Form>
              </div>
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
                navigate("/");
              } else {
                toast.error(JSON.stringify(signUpAttempt, null, 2));
              }
            } catch (err) {
              toast.error(JSON.stringify(err, null, 2));
            } finally {
              setButtonStatus(false);
              setSubmitting(false);
            }
          }}
        >
          {() => (
            <section className="bg-black/70 rounded-lg h-full w-full flex items-center justify-center">
              <div className="p-4 bg-black/50 backdrop-blur-sm text-white rounded-2xl space-y-2">
                <h1 className="mx-10 text-center font-medium text-3xl text-violet-600">
                  Verification Code
                </h1>
                <span className="block text-center text-gray-400 font-medium">
                  Enter the OTP
                </span>

                <p className="text-center text-gray-400 font-medium">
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
                    className="mx-auto my-4 block p-2 rounded-lg bg-violet-950 text-base font-sans hover:bg-violet-800 active:bg-violet-950"
                    type="submit"
                    disabled={buttonStatus}
                  >
                    {buttonStatus ? "Verifying..." : "Verify OTP"}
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

export default ClerkSignUp;
