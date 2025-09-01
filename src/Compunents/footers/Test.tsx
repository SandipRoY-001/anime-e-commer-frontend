import { lazy } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import WaterImage from "./WaterImage";
const ScrollableAutoCards = lazy(() => import("../ScrollableAutoCards"));
import { useGetHomeProductsQuery } from "../../services/backendProducts";

gsap.registerPlugin(ScrollTrigger);

const Test = () => {
  const { data } = useGetHomeProductsQuery();
  const banners = [
    {
      id: 1,
      title: "Discover Light Novels",
      subtitle: "Explore captivating stories and dive into fantasy worlds.",
      img: "banner1.jpg",
      cardsHeading: "Top Light Novels",
      data: data?.topLightNovels,
    },
    {
      id: 2,
      title: "Manga Collection",
      subtitle: "Catch up with your favorite manga series and new arrivals.",
      img: "banner2.jpg",
      cardsHeading: "Top Mangas",
      data: data?.topManga,
    },
    {
      id: 3,
      title: "Comics Universe",
      subtitle: "Unleash adventure with exclusive comic editions.",
      img: "banner3.jpg",
      cardsHeading: "Top Comics",
      data: data?.topComics,
    },
  ];
  useGSAP(() => {
    let sections = gsap.utils.toArray<HTMLDivElement>(".wrapper");

    sections.forEach((section) => {
      let img = section.querySelector(".banner-img");
      let cardsSection = section.querySelector(".banner-cards");
      let heading = section.querySelector(".banner-cards h2");
      let autoScroll = section.querySelector(".banner-cards .imgCon");

      gsap.set(img, { y: 0, scale: 1, borderRadius: 0 });
      gsap.set(cardsSection, { x: "100%" });
      gsap.set(heading, { opacity: 0, x: "50%" });
      gsap.set(autoScroll, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "300%",
          scrub: true,
          pin: true,
        },
      });

      tl.to(
        cardsSection,
        {
          x: "0%",
          duration: 0.5,
        },
        0.1
      );

      tl.to(
        heading,
        {
          x: "0%",
          opacity: 1,
          ease: "elastic",
          duration: 0.5,
        },
        0.3
      );
      tl.to(autoScroll, { opacity: 1, duration: 0.5 }, 0.3);
    });
  }, []);

  return (
    <main>
      {banners.map((banner) => (
        <section
          key={banner.id}
          className="relative top-0 left-0 wrapper overflow-hidden"
        >
          {/* imgcon */}
          <div className="relative top-0 left-0 banner-img h-[100vh] w-full z-0">
            <WaterImage url={banner.img} />

            <div className="absolute top-[60%] left-6 xl:left-20 space-y-1">
              {" "}
              <h2 className=" text-3xl xl:text-6xl text-primaryColor font-bold">
                {banner.title}
              </h2>
              <p className=" text-base xl:text-2xl text-gray-300 font-bold">
                {banner.subtitle}
              </p>
            </div>
          </div>
          {/* Details */}
          <div className="p-16 flex flex-col items-start space-y-6 banner-cards absolute top-0 h-[100dvh] w-[100dvw] bg-black/25 backdrop-blur-sm z-10">
            <h2 className="text-primaryColor text-3xl font-bold mt-8 ">
              {banner.cardsHeading}
            </h2>
            {banner.data && <ScrollableAutoCards items={banner.data} />}
          </div>
        </section>
      ))}
    </main>
  );
};

export default Test;
