import { lazy, useEffect, useState } from "react";
import { useGetOrdersQuery } from "../../services/backendProducts";
import { useSearchParams } from "react-router";
import AnimeLoader from "../LoadingPage";
import { useAuth } from "@clerk/clerk-react";
import { skipToken } from "@reduxjs/toolkit/query";
const OrderCards = lazy(() => import("../../Compunents/OrderCards"));

const UserOrderPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    const page = searchParams.get("page");
    if (page && !isNaN(Number(page))) return setCurrentPage(Number(page));
  }, [searchParams]);

  const { getToken, isLoaded } = useAuth();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      if (isLoaded) {
        const token = await getToken();
        setToken(token);
      }
    };

    fetchToken();
  }, [isLoaded, getToken]);

  const { data, isLoading, isError } = useGetOrdersQuery(
    token && currentPage ? { token, page: currentPage } : skipToken
  );

  if (isLoading) return <AnimeLoader />;
  if (isError) return <p>something went wrong</p>;
  console.log("im order data", data);
  return (
    <article className="min-h-[85vh]">
      <h2 className=" h-[6%] text-start text-2xl font-bold text-primaryColor my-4">
        MY ORDERS
      </h2>
      <section className="min-h-[90%] bg-primaryColor rounded-xl p-4 flex flex-col gap-2 ">
        {data?.orders.map((obj) =>
          obj.orderItems.map((orderItemObj) => (
            <OrderCards
              key={orderItemObj.productId._id}
              productObj={orderItemObj}
            />
          ))
        )}

        <section className="flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={currentPage == 1}
            onClick={() => {
              const newPage = currentPage - 1;
              setSearchParams({ page: newPage.toString() });
              setCurrentPage(newPage);
            }}
          >
            {" "}
            Previous{" "}
          </button>
          <span>showing 1 of 24 </span>
          <button
            onClick={() => {
              const newPage = currentPage + 1;
              setSearchParams({ page: newPage.toString() });
              setCurrentPage(newPage);
            }}
            type="button"
          >
            Next{" "}
          </button>
        </section>
      </section>
    </article>
  );
};

export default UserOrderPage;
