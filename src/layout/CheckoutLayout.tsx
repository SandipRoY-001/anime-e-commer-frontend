import { Outlet } from "react-router";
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
