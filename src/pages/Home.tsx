import { useState } from "react";
import { Autoplay, Pagination, Grid } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";
import offerBanner from "../assets/images/offer banner.png";
import reZero from "../assets/images/rezero.jpg";
import soloLevling from "../assets/images/soloLeveling.png";
import spiderMan from "../assets/images/spiderMan.jpg";
import { Link } from "react-router";
import GridScrollableCards from "../Compunents/GridScrollableCards";

export interface IProduct {
  image: string;
  name: string;
  titel: string;
  volume: number;
  price: number;
  discount: number;
  reviews: number;
}

const Home = () => {
  const [topLightNoval] = useState<IProduct[]>([
    {
      image: "https://cdn.myanimelist.net/images/anime/1522/128039.jpg",
      name: "Re:Zero - Starting Life in Another World",
      titel: "Re:Zero vol. 1",
      volume: 1,
      price: 700,
      discount: 10,
      reviews: 2100,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/11/39717.jpg",
      name: "Sword Art Online",
      titel: "Sword Art Online vol. 1",
      volume: 1,
      price: 650,
      discount: 12,
      reviews: 1950,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/1069/123309.jpg",
      name: "That Time I Got Reincarnated as a Slime",
      titel: "That Time I Got Reincarnated as a Slime vol. 1",
      volume: 1,
      price: 720,
      discount: 8,
      reviews: 1750,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/1945/136600.jpg",
      name: "Overlord",
      titel: "Overlord vol. 1",
      volume: 1,
      price: 680,
      discount: 10,
      reviews: 1600,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/7/71783.jpg",
      name: "No Game No Life",
      titel: "No Game No Life vol. 1",
      volume: 1,
      price: 600,
      discount: 15,
      reviews: 1400,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/11/61039.jpg",
      name: "The Irregular at Magic High School",
      titel: "The Irregular at Magic High School vol. 1",
      volume: 1,
      price: 690,
      discount: 10,
      reviews: 1550,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/13/22128.jpg",
      name: "Toradora! (light novel)",
      titel: "Toradora! vol. 1",
      volume: 1,
      price: 580,
      discount: 5,
      reviews: 1300,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/1530/117776.jpg",
      name: "Mushoku Tensei: Jobless Reincarnation",
      titel: "Mushoku Tensei vol. 1",
      volume: 1,
      price: 705,
      discount: 7,
      reviews: 1650,
    },
  ]);

  const [TopManga] = useState<IProduct[]>([
    {
      image: "https://cdn.myanimelist.net/images/manga/3/117681.jpg",
      name: "Naruto",
      titel: "Naruto: Shippuden Vol. 1",
      volume: 1,
      price: 1078,
      discount: 15,
      reviews: 1045,
    },
    {
      image: "https://cdn.myanimelist.net/images/manga/2/37846.jpg",
      name: "Attack on Titan",
      titel: "Attack on Titan: Final Season Vol. 1",
      volume: 29,
      price: 1110,
      discount: 20,
      reviews: 892,
    },
    {
      image: "https://cdn.myanimelist.net/images/manga/2/253146.jpg",
      name: "Jujutsu Kaisen",
      titel: "Jujutsu Kaisen Vol. 10",
      volume: 10,
      price: 995,
      discount: 10,
      reviews: 1345,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/1704/106947.jpg",
      name: "Demon Slayer",
      titel: "Demon Slayer: Kimetsu no Yaiba Vol. 8",
      volume: 8,
      price: 912,
      discount: 5,
      reviews: 978,
    },
    {
      image: "https://cdn.myanimelist.net/images/manga/1/209370.jpg",
      name: "My Hero Academia",
      titel: "My Hero Academia Vol. 15",
      volume: 15,
      price: 1162,
      discount: 25,
      reviews: 1102,
    },
    {
      image: "https://cdn.myanimelist.net/images/manga/3/216464.jpg",
      name: "Chainsaw Man",
      titel: "Chainsaw Man Vol. 7",
      volume: 7,
      price: 1036,
      discount: 15,
      reviews: 867,
    },
    {
      image: "https://cdn.myanimelist.net/images/manga/3/196272.jpg",
      name: "Tokyo Revengers",
      titel: "Tokyo Revengers Vol. 5",
      volume: 5,
      price: 951,
      discount: 10,
      reviews: 745,
    },
    {
      image: "https://cdn.myanimelist.net/images/manga/3/219741.jpg",
      name: "Spy x Family",
      titel: "Spy x Family Vol. 3",
      volume: 3,
      price: 912,
      discount: 5,
      reviews: 689,
    },
  ]);

  const [topComics] = useState<IProduct[]>([
    {
      image: "https://m.media-amazon.com/images/I/91OjBx3hSNL._SY425_.jpg",
      name: "Batman",
      titel: "Batman: The Killing Joke",
      volume: 1,
      price: 899,
      discount: 10,
      reviews: 2450,
    },
    {
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/d/90/55b6423472961/clean.jpg",
      name: "Spider-Man",
      titel: "Spider-Man: Into the Spider-Verse",
      volume: 1,
      price: 799,
      discount: 15,
      reviews: 2100,
    },
    {
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/6/30/58b06d5a1c717/portrait_uncanny.jpg",
      name: "X-Men",
      titel: "X-Men: Dark Phoenix Saga",
      volume: 1,
      price: 859,
      discount: 12,
      reviews: 1985,
    },
    {
      image:
        "https://static.dc.com/dc/files/default_images/1443_400x600.jpg?w=400",
      name: "Superman",
      titel: "Superman: Red Son",
      volume: 1,
      price: 780,
      discount: 10,
      reviews: 1720,
    },
    {
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/9/b0/5a5fa982d26e4/portrait_uncanny.jpg",
      name: "Iron Man",
      titel: "Iron Man: Extremis",
      volume: 1,
      price: 845,
      discount: 9,
      reviews: 1500,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/51iQFDKwogL._SY445_SX342_.jpg",
      name: "Watchmen",
      titel: "Watchmen: The Complete Edition",
      volume: 1,
      price: 999,
      discount: 20,
      reviews: 2650,
    },
    {
      image:
        "https://upload.wikimedia.org/wikipedia/en/1/17/The_Flash_Rebirth_%28hardcover_collection%29.jpg",
      name: "The Flash",
      titel: "The Flash: Rebirth",
      volume: 1,
      price: 735,
      discount: 13,
      reviews: 1380,
    },
    {
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/8/b0/4bb4137b0e3b7/standard_incredible.jpg",
      name: "Deadpool",
      titel: "Deadpool: Merc With a Mouth",
      volume: 1,
      price: 770,
      discount: 11,
      reviews: 1850,
    },
  ]);

  const [newArrivals] = useState<IProduct[]>([
    {
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiLuiQYu1gOJzumYhJmMWuvy9B_bef3SDtgw&s",
      name: "Witches Can’t Be Collared",
      titel: "Witches Can't Be Collared, Vol. 1",
      volume: 1,
      price: 800,
      discount: 10,
      reviews: 450,
    },
    {
      image:
        "https://cdn.novelupdates.com/images/2023/02/The-Strongest-Witch-in-the-World-Has-Started-I-Can-Live-Freely-in-the-World-Where-I-Can-Only-See-the-Capture-Site.png",
      name: "The World's Strongest Witch",
      titel: "The World's Strongest Witch, Vol. 1",
      volume: 1,
      price: 750,
      discount: 5,
      reviews: 320,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/91hd9eRMTQL._UF1000,1000_QL80_.jpg",
      name: "So I’m a Spider, So What? Ex",
      titel: "So I'm a Spider, So What? Ex, Vol. 1",
      volume: 1,
      price: 900,
      discount: 15,
      reviews: 610,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/8197BBFtNiL._UF1000,1000_QL80_.jpg",
      name: "Isekai Tensei: Recruited to Another World (Omnibus)",
      titel: "Isekai Tensei: Recruited to Another World Omnibus 1",
      volume: 1,
      price: 1200,
      discount: 20,
      reviews: 250,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BYmYwNmFmMmMtOTIxYi00ODQzLWJiZTMtM2MxYzA4ZjhjMzdjXkEyXkFqcGc@._V1_.jpg",
      name: "The Brilliant Healer’s New Life in the Shadows",
      titel: "The Brilliant Healer’s New Life in the Shadows, Vol. 1",
      volume: 1,
      price: 700,
      discount: 0,
      reviews: 150,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/81vHxHMz-hL._UF1000,1000_QL80_.jpg",
      name: "Campfire Cooking in Another World With My Absurd Skill (Omnibus)",
      titel: "Campfire Cooking in Another World With My Absurd Skill Omnibus 1",
      volume: 1,
      price: 1300,
      discount: 10,
      reviews: 500,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/910fK-o0DWL._UF1000,1000_QL80_.jpg",
      name: "Isekai Tensei: Recruited to Another World (Manga)",
      titel: "Isekai Tensei: Recruited to Another World Manga Vol. 1",
      volume: 1,
      price: 650,
      discount: 5,
      reviews: 200,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BNWVlNWM4MWEtYTNjYS00MmYzLTkzYmItYmI1YjkwM2U5NjAyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "Loner Life in Another World",
      titel: "Loner Life in Another World, Vol. 16",
      volume: 16,
      price: 850,
      discount: 10,
      reviews: 800,
    },
    {
      image:
        "https://imgv2-1-f.scribdassets.com/img/word_document/613368430/original/cc35caa26d/1?v=1",
      name: "Lonely Castle in the Mirror",
      titel: "Lonely Castle in the Mirror, Vol. 5",
      volume: 5,
      price: 780,
      discount: 0,
      reviews: 910,
    },
    {
      image: "https://cdn.myanimelist.net/images/anime/1332/139318.jpg",
      name: "Classroom of the Elite",
      titel: "Classroom of the Elite : 3-nensei-hen, Vol. 1",
      volume: 1,
      price: 680,
      discount: 5,
      reviews: 1200,
    },
    {
      image:
        "https://m.media-amazon.com/images/S/pv-target-images/a2e155cde2d8de89506c69a4351b93c8522b90acadafaf1406bc46cbc65fbd36.jpg",
      name: "Re:Zero - Starting Life in Another World",
      titel: "Re:Zero, Vol. 1",
      volume: 1,
      price: 720,
      discount: 8,
      reviews: 1800,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BZjc4ZGZkNjMtZTRkYS00Mjk4LTgwMzAtMzg1MWZlZjcxNDRhXkEyXkFqcGc@._V1_.jpg",
      name: "The Rising of the Shield Hero",
      titel: "The Rising of the Shield Hero, Vol. 1",
      volume: 1,
      price: 760,
      discount: 12,
      reviews: 2300,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/81cI9woulbL._UF1000,1000_QL80_.jpg",
      name: "Overlord",
      titel: "Overlord, Vol. 1",
      volume: 1,
      price: 850,
      discount: 10,
      reviews: 2600,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BNTQ5NzJjMjgtNDliNC00YTdmLWJiOTQtYWRiMzY4OWU5NGQ3XkEyXkFqcGc@._V1_.jpg",
      name: "Konosuba: God's Blessing on This Wonderful World!",
      titel: "Konosuba, Vol. 1",
      volume: 1,
      price: 780,
      discount: 7,
      reviews: 3000,
    },
    {
      image: "https://cdn2.penguin.com.au/covers/original/9781626920798.jpg",
      name: "No Game No Life",
      titel: "No Game No Life, Vol. 1",
      volume: 1,
      price: 800,
      discount: 10,
      reviews: 2700,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BOTczMjM3MDUtYmZjMC00YzZhLWE4ODQtNjg5YWU4NTJjNzY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "That Time I Got Reincarnated as a Slime",
      titel: "That Time I Got Reincarnated as a Slime, Vol. 1",
      volume: 1,
      price: 820,
      discount: 5,
      reviews: 3500,
    },
  ]);

  const [CompleteSeries] = useState<IProduct[]>([
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "Attack on Titan",
      titel: "Attack on Titan Complete Box Set",
      volume: 34,
      price: 6500,
      discount: 15,
      reviews: 8900,
    },
    {
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/7/72/Death_Note_Characters.jpg/250px-Death_Note_Characters.jpg",
      name: "Death Note",
      titel: "Death Note Black Edition Complete",
      volume: 12,
      price: 3200,
      discount: 10,
      reviews: 7200,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BNDczZWMyMjEtZDI0ZS00YThjLWE2MjEtNTIxNmVmZDhkNDg5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "Fullmetal Alchemist",
      titel: "Fullmetal Alchemist Complete Box Set",
      volume: 27,
      price: 5400,
      discount: 20,
      reviews: 6800,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BZTNjOWI0ZTAtOGY1OS00ZGU0LWEyOWYtMjhkYjdlYmVjMDk2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "Naruto",
      titel: "Naruto Complete Series",
      volume: 72,
      price: 10500,
      discount: 25,
      reviews: 15300,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BMWU1OGEwNmQtNGM3MS00YTYyLThmYmMtN2FjYzQzNzNmNTE0XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg",
      name: "Demon Slayer",
      titel: "Demon Slayer Complete Set",
      volume: 23,
      price: 4600,
      discount: 18,
      reviews: 9700,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BZWI2NzZhMTItOTM3OS00NjcyLThmN2EtZGZjMjlhYWMwODMzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "Tokyo Ghoul",
      titel: "Tokyo Ghoul + Tokyo Ghoul:re Complete",
      volume: 30,
      price: 5900,
      discount: 15,
      reviews: 8400,
    },
    {
      image:
        "https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece%2C_Volume_61_Cover_%28Japanese%29.jpg",
      name: "One Piece (so far)",
      titel: "One Piece Vol. 1-100 Box Collection",
      volume: 100,
      price: 15000,
      discount: 10,
      reviews: 22300,
    },
    {
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/7/72/Bleachanime.png/250px-Bleachanime.png",
      name: "Bleach",
      titel: "Bleach Complete Box Set",
      volume: 74,
      price: 11000,
      discount: 22,
      reviews: 10100,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BN2VlNTdlMzQtYzE5OC00YmYwLTgyZTItYjEzMWY0ZDNjMTJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "Dragon Ball Z",
      titel: "Dragon Ball Z Complete Edition",
      volume: 26,
      price: 5200,
      discount: 12,
      reviews: 7600,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/81eVcxUwfRL._UF1000,1000_QL80_.jpg",
      name: "Spy x Family",
      titel: "Spy x Family Complete Vol. 1–12",
      volume: 12,
      price: 3000,
      discount: 8,
      reviews: 4500,
    },
    {
      image: "https://cdn2.penguin.com.au/covers/original/9781626920798.jpg",
      name: "No Game No Life",
      titel: "No Game No Life Complete Set",
      volume: 10,
      price: 2600,
      discount: 10,
      reviews: 3200,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BOTczMjM3MDUtYmZjMC00YzZhLWE4ODQtNjg5YWU4NTJjNzY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "That Time I Got Reincarnated as a Slime",
      titel: "Tensei Shitara Slime Datta Ken Complete",
      volume: 22,
      price: 4800,
      discount: 15,
      reviews: 5600,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BNTQ5NzJjMjgtNDliNC00YTdmLWJiOTQtYWRiMzY4OWU5NGQ3XkEyXkFqcGc@._V1_.jpg",
      name: "Konosuba: God's Blessing on This Wonderful World!",
      titel: "Konosuba Complete Collection",
      volume: 17,
      price: 3500,
      discount: 10,
      reviews: 4100,
    },
    {
      image:
        "https://m.media-amazon.com/images/M/MV5BZjc4ZGZkNjMtZTRkYS00Mjk4LTgwMzAtMzg1MWZlZjcxNDRhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      name: "The Rising of the Shield Hero",
      titel: "Shield Hero Complete Series",
      volume: 22,
      price: 4400,
      discount: 12,
      reviews: 3700,
    },
    {
      image:
        "https://m.media-amazon.com/images/S/pv-target-images/a2e155cde2d8de89506c69a4351b93c8522b90acadafaf1406bc46cbc65fbd36.jpg",
      name: "Re:Zero - Starting Life in Another World",
      titel: "Re:Zero Complete Series",
      volume: 33,
      price: 6200,
      discount: 8,
      reviews: 6900,
    },
    {
      image:
        "https://m.media-amazon.com/images/I/81cI9woulbL._UF1000,1000_QL80_.jpg",
      name: "Overlord",
      titel: "Overlord Complete Collection",
      volume: 18,
      price: 3900,
      discount: 10,
      reviews: 5200,
    },
  ]);

  return (
    <main className="h-max w-full font-bold text-xl ">
      <img
        className="my-4 mx-auto h-[4rem] w-[30rem]"
        src={offerBanner}
        alt="offerImg"
      />
      <Swiper
        className="h-[59dvh] mt-4"
        spaceBetween={10}
        slidesPerView={1}
        modules={[Autoplay, Pagination]}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
      >
        <SwiperSlide virtualIndex={0}>
          <img className="h-full w-full object-cover" src={reZero} alt="img" />
        </SwiperSlide>
        <SwiperSlide virtualIndex={1}>
          <img
            className="h-full w-full object-cover"
            src={soloLevling}
            alt="bannerImg"
          />
        </SwiperSlide>
        <SwiperSlide virtualIndex={2}>
          <img className="h-full w-full object-cover" src={spiderMan} alt="" />
        </SwiperSlide>
      </Swiper>

      <img
        className="mx-auto my-4 px-8 max-h-[5rem]"
        src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/8/4/83297906-49a7-4be0-b43b-9229abc681eb1754309162401-Bank-Strip-1.gif"
        alt="payments"
      />
      {/* New Rivied */}
      <section className="my-4">
        <h2 className="my-4 text-3xl text-center text-violet-800 dark:text-violet-600">
          New Arrivals
        </h2>
        <GridScrollableCards list={newArrivals} />
      </section>
      {/* Top Light Novels*/}
      <section className="my-7 px-6">
        <h2 className="my-4  text-violet-800 dark:text-violet-600">
          Top Light Novels
        </h2>
        <ScrollableAutoCards items={topLightNoval} />
      </section>
      {/* Top Mangas */}
      <section className="my-7 px-6">
        <h2 className="my-4  text-violet-800 dark:text-violet-600">
          Top Mangas
        </h2>
        <ScrollableAutoCards items={TopManga} />
      </section>
      {/* Top Comics */}
      <section className="my-7 px-6">
        <h2 className="my-4  text-violet-800 dark:text-violet-600">
          Top Comics
        </h2>
        <ScrollableAutoCards items={topComics} />
      </section>

      {/* complete series */}
      <section className="my-4">
        <h2 className="my-4 text-3xl text-center text-violet-800 dark:text-violet-600">
          Complete Series
        </h2>
        <GridScrollableCards list={CompleteSeries} />
      </section>
    </main>
  );
};

export default Home;
