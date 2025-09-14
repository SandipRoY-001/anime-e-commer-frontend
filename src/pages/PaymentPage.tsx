import React, { useEffect, useState } from "react";
import BagSummary from "../Compunents/BagSummary";
import { useAppSelector } from "../App/hooks";
import { useNavigate } from "react-router";

const Payment: React.FC = () => {
  const address = useAppSelector((state) => state.userOrderAddress);
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "card">("cod");

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "cod") {
      alert("Cash on Delivery selected!");
      // Call your backend API for COD
    } else if (paymentMethod === "card") {
      alert("Redirecting to Stripe checkout...");
      // Call your backend API for Stripe checkout
    }
  };

  useEffect(() => {
    if (!address.items) {
      navigate("/checkout/address");
    }
  }, [address]);

  return (
    <main className=" py-2 px-1 md:py-6 md:px-4 xl:px-10 ">
      <h1
        id="payment-heading"
        className="text-2xl font-bold mb-4 text-primaryColor"
      >
        Payment Details
      </h1>
      <section className="flex flex-col xl:flex-row justify-evenly gap-10">
        <div
          aria-labelledby="payment-heading"
          className="bg-primaryColor text-white rounded-lg p-6 w-full xl:w-[60%] shadow-lg"
        >
          {/* Dlivery Address */}
          <div>
            <h2 className="my-2 pb-1 text-base font-bold border-b border-white w-full">
              Dilivery Address :-
            </h2>
            {address?.items && (
              <div className="p-3 rounded-md bg-white/15 my-6">
                <p className="font-bold text-sm">
                  {address.items.name}{" "}
                  <span className="text-secondaryColor/80">
                    ({address.items.mobile})
                  </span>
                </p>
                <p className="text-sm">
                  {address.items.address}, {address.items.locality}
                </p>
                <p className="text-sm">
                  {address.items.city}, {address.items.state} -{" "}
                  {address.items.pincode}
                </p>
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Payment Methods */}
            <fieldset className="space-y-3">
              <legend className="pb-2 my-2 text-base font-bold border-b border-white w-full">
                Select Payment Method
              </legend>

              <div className="flex items-center space-x-3 bg-indigo-700/60 rounded-md p-3">
                <input
                  type="radio"
                  id="cod"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => {
                    if (e.target.checked) return setPaymentMethod("cod");
                  }}
                  className="h-4 w-4 accent-secondaryColor"
                />
                <label htmlFor="cod" className="cursor-pointer">
                  Cash on Delivery
                </label>
              </div>

              <div className="flex items-center space-x-3 bg-indigo-700/60 rounded-md p-3">
                <input
                  type="radio"
                  id="card"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => {
                    if (e.target.checked) return setPaymentMethod("card");
                  }}
                  className="h-4 w-4 accent-secondaryColor/80"
                />

                <label htmlFor="card" className="cursor-pointer">
                  Pay with Card
                </label>
              </div>

              {/* Placeholder for future payment methods */}
              <div className="bg-white/20 rounded-md p-3 text-sm text-gray-300 italic">
                + More payment options coming soon
              </div>
            </fieldset>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-secondaryColor/80 hover:bg-secondaryColor text-white font-medium py-2 px-4 rounded-lg transition"
            >
              Confirm Payment
            </button>
          </form>
        </div>
        <BagSummary paymentMethod={paymentMethod} />
      </section>
    </main>
  );
};

export default Payment;
