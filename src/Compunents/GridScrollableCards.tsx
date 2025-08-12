import { Grid } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router";
import type { IProduct } from "../pages/Home";
const GridScrollableCards: React.FC<{ list: IProduct[] }> = ({ list }) => {
  return (
    <Swiper
      className="h-[32rem] w-full my-4 py-2 bg-cover bg-[url('https://st4.depositphotos.com/30440304/40071/i/450/depositphotos_400719540-stock-photo-brushed-painted-abstract-background-wild.jpg')] "
      modules={[Grid]}
      spaceBetween={10}
      slidesPerView={3.5}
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
          className="h-full text-white text-sm text-center font-semibold dark:font-light truncate p-2"
        >
          <Link className="h-full" key={i} to={`/products/${e.titel}`}>
            <img className="mx-auto h-[70%]" src={e.image} alt="productImg" />
            <p>{e.name}</p>
            <p>{e.titel}</p>
            <p>
              <span className="text-violet-300">vol:{e.volume}</span>
              {"  "}
              <span className="text-violet-300">
                MRP: &#8377;{" "}
                {Math.floor(e.price - (e.price * e.discount) / 100)}
              </span>
            </p>
            <p className="text-violet-300">reviews: {e.reviews}</p>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default GridScrollableCards;
