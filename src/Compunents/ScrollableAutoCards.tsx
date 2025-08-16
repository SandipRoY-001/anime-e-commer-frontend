import React from "react";
import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const ScrollableAutoCards: React.FC<{
  items: Iproduct[];
  speed?: number;
}> = ({ items, speed }) => {
  const stock = items.map(
    (obj) => obj.sellers.find((e) => e.stock > 0) || obj.sellers[0]
  );
  return (
    <Swiper
      className="h-[25rem] w-full my-4"
      spaceBetween={10}
      slidesPerView={2}
      modules={[Autoplay]}
      autoplay={{
        delay: speed || 2000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      loop={true}
      breakpoints={{
        768: {
          slidesPerView: 3,
        },
        1024: {
          slidesPerView: 4,
        },
      }}
    >
      {items.length > 0 &&
        items.map((e, i) => (
          <SwiperSlide
            key={i}
            virtualIndex={i}
            className="h-full text-sm text-center font-semibold dark:font-light whitespace-nowrap overflow-hidden text-ellipsis p-2"
          >
            <Link className="h-full" key={i} to={`/products/${e.title}`}>
              <img
                className="mx-auto h-[70%] object-cover"
                src={e.image}
                alt="productImg"
              />
              <p>{e.seriesName}</p>
              <p>{e.title}</p>
              <p>
                <span className="text-violet-800 dark:text-violet-400">
                  vol:{e.vol}
                </span>
                {"  "}
                <span className="text-violet-800 dark:text-violet-400">
                  MRP: &#8377;{" "}
                  {Math.floor(
                    stock[i].price - (stock[i].price * stock[i].discount) / 100
                  )}
                </span>
              </p>
              <p className="text-violet-800 dark:text-violet-400">
                reviews: {e.review.length}
              </p>
            </Link>
          </SwiperSlide>
        ))}
    </Swiper>
  );
};

export default ScrollableAutoCards;
