import { lazy, useEffect, useState } from "react";
import { useGetOrdersQuery } from "../../services/backendProducts";
import { useSearchParams } from "react-router";
import AnimeLoader from "../LoadingPage";
import { useAuth } from "@clerk/clerk-react";
import { skipToken } from "@reduxjs/toolkit/query";
const OrderCards = lazy(() => import("../../Compunents/OrderCards"));
import { ArrowLeft } from "lucide-react";

const UserOrderPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [detailPrdt, setDetailPrdt] = useState<{
    view: boolean;
    ordObj: IOrder | null;
    viewPrdt: IorderItems | null;
  }>({ view: false, ordObj: null, viewPrdt: null });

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
  console.log("im data", data);
  return (
    <article className="min-h-[85vh]">
      {detailPrdt.view && detailPrdt.ordObj && detailPrdt.viewPrdt ? (
        <section>
          <ArrowLeft
            onClick={() =>
              setDetailPrdt({ view: false, ordObj: null, viewPrdt: null })
            }
            size={30}
            className="text-primaryColor"
          />
          <section className="mt-6 rounded-lg flex flex-col justify-center items-center gap-2 p-4 bg-primaryColor/40">
            <img
              className="h-[10rem] rounded-md"
              src={detailPrdt.viewPrdt.productId.image}
              alt="productImg"
            />
            <div className="text-center">
              <h3 className="font-bold text-primaryColor">
                {detailPrdt.viewPrdt.productId.title}
              </h3>
              <p className="text-sm text-wrap text-texts">
                {" "}
                {detailPrdt.viewPrdt.productId.description}
              </p>
              <span className="text-sm font-bold text-secondaryColor">
                {detailPrdt.viewPrdt.discountMRP}
              </span>
            </div>
          </section>

          {/* order summery section*/}
          <section className="mt-6 bg-primaryColor p-4 rounded-lg text-white">
            <h3 className="font-bold text-lg mb-2">
              OrderId :- {detailPrdt.ordObj._id}{" "}
            </h3>
            {detailPrdt.view &&
              detailPrdt.ordObj &&
              detailPrdt.viewPrdt &&
              detailPrdt.ordObj.orderItems.map((item) => (
                <OrderCards
                  key={item.productId._id}
                  productObj={item}
                  setOrderDetail={setDetailPrdt}
                />
              ))}
          </section>
        </section>
      ) : (
        <>
          <h2 className=" h-[6%] text-start text-2xl font-bold text-primaryColor my-4">
            MY ORDERS
          </h2>
          <section className="min-h-[90%] bg-primaryColor rounded-xl p-4 flex flex-col gap-2 ">
            {data?.orders.map((orderObj) =>
              orderObj.orderItems.map((orderItemObj) => (
                <OrderCards
                  key={orderItemObj.productId._id}
                  ordObj={orderObj}
                  productObj={orderItemObj}
                  setOrderDetail={setDetailPrdt}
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
        </>
      )}
    </article>
  );
};

export default UserOrderPage;
