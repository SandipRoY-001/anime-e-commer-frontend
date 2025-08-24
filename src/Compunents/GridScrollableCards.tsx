import { Grid } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router";

const GridScrollableCards: React.FC<{ list: IProduct[] }> = ({ list }) => {
  const stock = list.map(
    (obj) => obj.sellers.find((e) => e.stock > 0) || obj.sellers[0]
  );
  return (
    <Swiper
      className="h-[40rem] w-full my-10 py-4 bg-cover bg-violet-600 dark:bg-[#1b1b1b] backdrop:blur-md"
      modules={[Grid]}
      spaceBetween={20}
      slidesPerView={2.5}
      grid={{ rows: 2, fill: "row" }}
      breakpoints={{
        1024: {
          slidesPerView: 4.5,
        },
      }}
    >
      {list.map((e, i) => (
        <SwiperSlide
          key={i}
          virtualIndex={i}
          className="h-full text-white text-sm text-center font-semibold whitespace-nowrap overflow-hidden text-ellipsis rounded-t-xl bg-gradient-to-b from-violet-500 to-violet-600"
        >
          <Link className="h-full" key={i} to={`/products/${e.title}`}>
            <img
              loading="lazy"
              className="mx-auto h-[70%]"
              src={e.image}
              alt="productImg"
            />
            <p className="font-semibold">{e.seriesName}</p>
            <p className="font-semibold">{e.title}</p>
            <p>
              <span className=" text-violet-300">vol:{e.vol}</span>
              {"  "}
              <span className="text-xs">
                MRP: &#8377;{" "}
                {Math.floor(
                  stock[i].price - (stock[i].price * stock[i].discount) / 100
                )}
              </span>
            </p>
            <p className="text-violet-300">rating: {e.ratingCount}</p>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default GridScrollableCards;
