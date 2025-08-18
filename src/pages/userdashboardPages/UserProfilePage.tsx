import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useUser } from "@clerk/clerk-react";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
  username: Yup.string().required("Required"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]+$/, "Must be a number")
    .min(10, "Too short")
    .required("Required"),
});

const UserProfilePage = () => {
  const { isLoaded, user } = useUser();
  return (
    <section
      aria-labelledby="user-details-form-title"
      className="h-full flex flex-col justify-center"
    >
      <h2
        id="user-details-form-title"
        className="p-2 text-white text-2xl font-semibold bg-violet-600 dark:bg-violet-800 text-center rounded-t-lg"
      >
        Profile
      </h2>

      <Formik
        initialValues={{
          email: user?.emailAddresses,
          username: user?.username,
          phoneNumber: String(user?.unsafeMetadata.phoneNumber),
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Form Submitted", values);
        }}
      >
        {({ values }) => (
          <Form
            noValidate
            aria-label="User details form"
            className="p-6 space-y-14 bg-violet-600  dark:bg-violet-800 rounded-b-lg"
          >
            {/* Email */}
            <div className="relative my-8">
              <Field
                id="email"
                name="email"
                type="email"
                placeholder=" "
                readOnly
                className="peer p-2 w-full text-white dark:bg-white/20 bg-black/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
                aria-required="true"
              />
              <label
                htmlFor="email"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.email?.length ?? 0
                    ? "-top-5 text-xs font-semibold"
                    : "top-2.5"
                }`}
              >
                Email*
              </label>
              <ErrorMessage
                name="email"
                component="div"
                aria-live="polite"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Username */}
            <div className="relative my-8">
              <Field
                id="username"
                name="username"
                type="text"
                placeholder=" "
                className="peer p-2 w-full text-white dark:bg-white/20 bg-black/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
                aria-required="true"
                onBlur={async () => {
                  if (!isLoaded) return;
                  if (values.username === user?.username) return;
                  console.log("im username", values.username);
                  try {
                    const res = await user?.update({
                      username: values.username,
                    });

                    if (res) user?.reload();
                  } catch (error) {
                    toast.error("failed to update User Name");
                  }
                }}
              />
              <label
                htmlFor="username"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.username?.length ?? 0
                    ? "-top-5 text-xs font-semibold"
                    : "top-2.5"
                }`}
              >
                Username*
              </label>
              <ErrorMessage
                name="username"
                component="div"
                aria-live="polite"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Phone Number */}
            <div className="relative my-8">
              <Field
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder=" "
                className="peer p-2 w-full text-white dark:bg-white/20 bg-black/20 backdrop:blur-md border rounded-md placeholder-transparent focus:outline-none"
                aria-required="true"
                onBlur={async () => {
                  if (!isLoaded) return;
                  if (
                    values.phoneNumber ===
                    String(user?.unsafeMetadata.phoneNumber)
                  )
                    return;
                  try {
                    const res = await user?.update({
                      username: `+91${values.phoneNumber}`,
                    });

                    if (res) user?.reload();
                  } catch (error) {
                    toast.error("failed to update User Name");
                  }
                }}
              />
              <label
                htmlFor="phoneNumber"
                className={`absolute left-2 text-white text-sm transition-all peer-focus:-top-5 peer-focus:font-semibold ${
                  values.phoneNumber?.length ?? 0
                    ? "-top-5 text-xs font-semibold"
                    : "top-2.5"
                }`}
              >
                Phone Number*
              </label>
              <ErrorMessage
                name="phoneNumber"
                component="div"
                aria-live="polite"
                className="text-red-500 text-sm mt-1"
              />
            </div>
          </Form>
        )}
      </Formik>
    </section>
  );
};

export default UserProfilePage;
