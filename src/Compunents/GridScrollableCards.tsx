import { Grid } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router";

const GridScrollableCards: React.FC<{ list: IProduct[] }> = ({ list }) => {
  const stock = list.map(
    (obj) => obj.sellers.find((e) => e.stock > 0) || obj.sellers[0]
  );
  return (
    <Swiper
      className="h-[120dvh] mx-4 bg-[#f9fafb] dark:bg-[#1b1b1b]"
      modules={[Grid]}
      slidesPerView={1.5}
      spaceBetween={10}
      grid={{ rows: 2, fill: "row" }}
      breakpoints={{
        768: {
          slidesPerView: 3.5,
        },
        1024: {
          slidesPerView: 4.5,
        },
        1280: {
          slidesPerView: 5.5,
        },
        1536: {
          slidesPerView: 6.5,
        },
      }}
    >
      {list.map((e, i) => (
        <SwiperSlide
          key={i}
          virtualIndex={i}
          className="h-[40%] text-sm rounded-2xl backdrop-blur-md bg-texts/10 overflow-hidden"
        >
          <Link
            className="h-full w-full p-2 flex flex-col items-center justify-evenly"
            key={i}
            to={`/products/${e.title}`}
          >
            <img
              loading="lazy"
              className="object-cover mx-auto h-[65%] rounded-lg"
              src={e.image}
              alt="productImg"
            />
            <div className="w-full flex flex-col text-center items-center justify-evenly text-texts text-sm font-normal dark:text-gray-300 overflow-hidden">
              <p className="w-full px-2 font-bold text-base text-primaryColor truncate whitespace-nowrap">
                {e.seriesName}
              </p>
              <p className="w-full px-2 truncate whitespace-nowrap">
                {e.title}
              </p>
              <p className="w-[70%] truncate whitespace-nowrap text-sm text-center">
                <span>vol: {e.vol}</span>{" "}
                <span className="text-secondaryColor">
                  MRP: &#8377;{" "}
                  {Math.floor(
                    stock[i].price - (stock[i].price * stock[i].discount) / 100
                  )}
                </span>
              </p>
              <p className="text-accent">Rating: {e.ratingCount}</p>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default GridScrollableCards;
