import React from "react";
import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Keyboard } from "swiper/modules";

const ScrollableAutoCards: React.FC<{
  items: IProduct[];
  speed?: number;
}> = ({ items, speed }) => {
  const stock = items.map(
    (obj) => obj.sellers.find((e) => e.stock > 0) || obj.sellers[0]
  );

  return (
    <Swiper
      className="h-[25rem] w-full imgCon"
      grabCursor={true}
      centeredSlides={false}
      slidesPerView={1}
      freeMode={true}
      spaceBetween={20}
      modules={[FreeMode, Keyboard, Autoplay]}
      keyboard={{
        enabled: true,
        onlyInViewport: true,
        pageUpDown: true,
      }}
      autoplay={{
        delay: speed || 2000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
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
            className="h-full bg-gradient-to-b from-texts/20 to-white/50 dark:from-white/10 dark:to-primaryColor backdrop:blur-sm rounded-xl text-sm text-center whitespace-nowrap overflow-hidden text-ellipsis p-3"
          >
            <Link className="h-full" to={`/products/${e.title}`}>
              <img
                loading="lazy"
                className="mx-auto h-[70%] object-cover rounded-md"
                src={e.image}
                alt="productImg"
              />
              <div className="my-2 space-y-1 text-texts font-normal text-sm">
                <h2 className="text-lg font-bold text-primaryColor whitespace-nowrap overflow-hidden text-ellipsis">
                  {e.seriesName}
                </h2>
                <p className="whitespace-nowrap overflow-hidden text-ellipsis">
                  {e.title}
                </p>
                <p>
                  <span>vol: {e.vol}</span>{" "}
                  <span className="text-secondaryColor">
                    MRP: &#8377;{" "}
                    {Math.floor(
                      stock[i].price -
                        (stock[i].price * stock[i].discount) / 100
                    )}
                  </span>
                </p>
                <p className="text-accent">reviews: {e.ratingCount}</p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
    </Swiper>
  );
};

export default ScrollableAutoCards;
