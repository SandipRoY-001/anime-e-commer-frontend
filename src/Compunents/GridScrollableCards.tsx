import { Grid } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router";
const GridScrollableCards: React.FC<{ list: Iproduct[] }> = ({ list }) => {
  const stock = list.map(
    (obj) => obj.sellers.find((e) => e.stock > 0) || obj.sellers[0]
  );
  return (
    <Swiper
      className="h-[33rem] w-full my-4 py-2 bg-cover bg-[url('https://st4.depositphotos.com/30440304/40071/i/450/depositphotos_400719540-stock-photo-brushed-painted-abstract-background-wild.jpg')] "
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
          className="h-full text-white text-sm text-center font-normal whitespace-nowrap overflow-hidden text-ellipsis p-2"
        >
          <Link className="h-full" key={i} to={`/products/${e.title}`}>
            <img className="mx-auto h-[70%]" src={e.image} alt="productImg" />
            <p>{e.seriesName}</p>
            <p>{e.title}</p>
            <p>
              <span className="text-xs text-violet-300">vol:{e.vol}</span>
              {"  "}
              <span className="text-xs text-violet-300">
                MRP: &#8377;{" "}
                {Math.floor(
                  stock[i].price - (stock[i].price * stock[i].discount) / 100
                )}
              </span>
            </p>
            <p className="text-xs text-violet-300">reviews: {e.review}</p>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default GridScrollableCards;
