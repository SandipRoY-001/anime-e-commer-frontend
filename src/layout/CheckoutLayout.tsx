import { Outlet } from "react-router";
import Footer from "../Compunents/footers/Footer";
import CheckoutHeader from "../Compunents/headers/CheckOutHeader";

const CheckoutLayout = () => {
  // const linkCommenStyle = ""
  return (
    <>
      <CheckoutHeader />
      <Outlet />
    </>
  );
};

export default CheckoutLayout;
