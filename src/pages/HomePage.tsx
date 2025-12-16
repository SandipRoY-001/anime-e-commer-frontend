import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";
import offerBanner from "../assets/images/offer banner.png";
import GridScrollableCards from "../Compunents/GridScrollableCards";
import { motion } from "motion/react";
import { useGetHomeProductsQuery } from "../services/backendProducts";

const banners = [
  {
    id: 1,
    title: "Discover Light Novels",
    subtitle: "Explore captivating stories and dive into fantasy worlds.",
    img: "https://i.pinimg.com/736x/78/54/ab/7854ab62a260ffa7926092e2a9e5a09b.jpg",
  },
  {
    id: 2,
    title: "Manga Collection",
    subtitle: "Catch up with your favorite manga series and new arrivals.",
    img: "https://i.pinimg.com/1200x/b3/a8/a9/b3a8a9c1c1e1f743b05726e79f1ff218.jpg",
  },
  {
    id: 3,
    title: "Comics Universe",
    subtitle: "Unleash adventure with exclusive comic editions.",
    img: "https://i.pinimg.com/736x/e2/5c/56/e25c56b9cda1fc1027eaea26923b7160.jpg",
  },
];

const Home = () => {
  const { data } = useGetHomeProductsQuery();

  return (
    <main className="font-bold text-xl ">
      <motion.img
        animate={{ scale: [0, 1.4, 1] }}
        transition={{ delay: 0.5, duration: 0.5, ease: "easeIn" }}
        className="my-8 mx-auto h-[3.5rem] w-[26rem]"
        src={offerBanner}
        alt="offerImg"
      />
      {/* banner slider */}
      <motion.div
        className="z-30"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5, ease: "easeIn" }}
      >
        {" "}
        <div className="h-[65dvh] relative">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop={true}
            pagination={{ clickable: true }}
            navigation
            className="h-full rounded-2xl shadow-xl mx-4"
          >
            {banners.map((banner) => (
              <SwiperSlide key={banner.id}>
                <div className="relative w-full h-full">
                  <img
                    src={banner.img}
                    alt={banner.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black to-black/20 rounded-2xl" />

                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute left-8 top-1/2 -translate-y-1/2 text-white max-w-lg"
                  >
                    <h2 className="text-4xl ml-10 font-extrabold drop-shadow-lg bg-primaryColor bg-clip-text text-transparent">
                      {banner.title}
                    </h2>
                    <p className="mt-3 ml-10 text-lg font-medium">
                      {banner.subtitle}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-5 ml-10 px-6 py-3 rounded-xl bg-primaryColor font-semibold shadow-lg"
                    >
                      Shop Now
                    </motion.button>
                  </motion.div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <img
          className="mx-auto my-8 px-8 max-h-[5rem]"
          src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/8/4/83297906-49a7-4be0-b43b-9229abc681eb1754309162401-Bank-Strip-1.gif"
          alt="payments"
        />
      </motion.div>

      {/* Trending Series */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        viewport={{ once: true, amount: 0.2 }}
        className="my-20"
      >
        <motion.h2
          className="my-10 text-3xl text-center text-primaryColor"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Trending Series
        </motion.h2>
        {data?.bestSellsProducts && (
          <GridScrollableCards list={data?.bestSellsProducts || []} />
        )}
      </motion.section>

      {/* Top Light Novels */}
      <motion.section
        className="px-6 my-20 relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="absolute top-0 inset-0 bg-gradient-to-r from-pink-500 via-yellow-400 to-blue-500 rounded-full blur-3xl opacity-30" />

        <h2 className="my-14 text-3xl text-primaryColor relative z-10">
          Top Light Novels
        </h2>

        <div className="relative z-10">
          {data?.topLightNovels && (
            <ScrollableAutoCards items={data.topLightNovels || []} />
          )}
        </div>
      </motion.section>

      {/* Top Mangas */}
      <motion.section
        className="px-6 relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="absolute top-0 inset-0 bg-gradient-to-r from-pink-500 via-yellow-400 to-blue-500 rounded-full blur-3xl opacity-30" />

        <h2 className="my-14 text-3xl text-primaryColor">Top Mangas</h2>

        {data?.topManga && <ScrollableAutoCards items={data?.topManga || []} />}
      </motion.section>

      {/* Top Comics */}
      <motion.section
        className=" px-6 relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-yellow-400 to-blue-500 rounded-full blur-3xl opacity-30" />

        <h2 className="my-14 text-3xl text-primaryColor">Top Comics</h2>
        {data?.topComics && (
          <ScrollableAutoCards items={data.topComics || []} />
        )}
      </motion.section>

      {/* New Arrivals */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        viewport={{ once: true, amount: 0.2 }}
        className="my-20"
      >
        <motion.h2
          className="my-14 text-3xl text-center text-primaryColor"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          New Arrivals
        </motion.h2>
        {data?.newProducts && (
          <GridScrollableCards list={data?.newProducts || []} />
        )}
      </motion.section>
    </main>
  );
};

export default Home;
