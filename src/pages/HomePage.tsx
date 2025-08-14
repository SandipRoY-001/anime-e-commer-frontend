import { useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";
import offerBanner from "../assets/images/offer banner.png";
import reZero from "../assets/images/rezero.jpg";
import soloLevling from "../assets/images/soloLeveling.png";
import spiderMan from "../assets/images/spiderMan.jpg";
import { Link } from "react-router";
import GridScrollableCards from "../Compunents/GridScrollableCards";

const Home = () => {
  const [topLightNoval] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Re:Zero - Starting Life in Another World",
      vol: 1,
      title: "The End of the Beginning, and the Beginning of the End",
      description:
        "Subaru Natsuki is transported to a fantasy world where he discovers he can rewind time upon death, but at a painful cost.",
      category: "light novel",
      genres: "Fantasy",
      image: "https://cdn.myanimelist.net/images/anime/1522/128039.jpg",
      review: "4.8/5 - Emotional and suspenseful isekai masterpiece.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 700, discount: 10 },
        { sellerId: "s2", stock: 4, price: 720, discount: 8 },
      ],
    },
    {
      id: "2",
      seriesName: "Sword Art Online",
      vol: 1,
      title: "Aincrad",
      description:
        "Players trapped in a virtual reality MMORPG must clear the game to escape, but death in-game means death in real life.",
      category: "light novel",
      genres: "Action",
      image: "https://cdn.myanimelist.net/images/anime/11/39717.jpg",
      review: "4.6/5 - Iconic VRMMORPG adventure.",
      sellers: [
        { sellerId: "s1", stock: 12, price: 650, discount: 12 },
        { sellerId: "s2", stock: 6, price: 670, discount: 10 },
      ],
    },
    {
      id: "3",
      seriesName: "That Time I Got Reincarnated as a Slime",
      vol: 1,
      title: "The Storm Dragon, Veldora",
      description:
        "A man reincarnates in a fantasy world as a slime with unique powers, aiming to create a peaceful monster nation.",
      category: "light novel",
      genres: "Fantasy",
      image: "https://cdn.myanimelist.net/images/anime/1069/123309.jpg",
      review: "4.7/5 - Fun mix of power fantasy and humor.",
      sellers: [
        { sellerId: "s1", stock: 15, price: 720, discount: 8 },
        { sellerId: "s2", stock: 0, price: 740, discount: 5 },
      ],
    },
    {
      id: "4",
      seriesName: "Overlord",
      vol: 1,
      title: "The Undead King",
      description:
        "A gamer finds himself trapped in his favorite MMORPG as his in-game undead overlord character.",
      category: "light novel",
      genres: "Dark Fantasy",
      image: "https://cdn.myanimelist.net/images/anime/1945/136600.jpg",
      review: "4.6/5 - Ruthless yet strategic fantasy tale.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 680, discount: 10 },
        { sellerId: "s2", stock: 5, price: 700, discount: 7 },
      ],
    },
    {
      id: "5",
      seriesName: "No Game No Life",
      vol: 1,
      title: "It Seems the Gamer Siblings Will Conquer a Fantasy World",
      description:
        "Siblings Sora and Shiro, undefeated gamers, are summoned to a world where everything is decided by games.",
      category: "light novel",
      genres: "Strategy",
      image: "https://cdn.myanimelist.net/images/anime/7/71783.jpg",
      review: "4.7/5 - Colorful, witty, and clever.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 600, discount: 15 },
        { sellerId: "s2", stock: 3, price: 620, discount: 12 },
      ],
    },
    {
      id: "6",
      seriesName: "The Irregular at Magic High School",
      vol: 1,
      title: "Enrollment",
      description:
        "In a world where magic is a technology, siblings Tatsuya and Miyuki Shiba enroll in a prestigious magic school.",
      category: "light novel",
      genres: "Magic",
      image: "https://cdn.myanimelist.net/images/anime/11/61039.jpg",
      review: "4.5/5 - Tech-magic blend with tactical battles.",
      sellers: [
        { sellerId: "s1", stock: 14, price: 690, discount: 10 },
        { sellerId: "s2", stock: 0, price: 710, discount: 8 },
      ],
    },
    {
      id: "7",
      seriesName: "Toradora! (Light Novel)",
      vol: 1,
      title: "Tiger and Dragon",
      description:
        "Two unlikely classmates form a pact to help each other confess to their crushes, leading to unexpected feelings.",
      category: "light novel",
      genres: "Romance",
      image: "https://cdn.myanimelist.net/images/anime/13/22128.jpg",
      review: "4.8/5 - Heartwarming romantic comedy.",
      sellers: [
        { sellerId: "s1", stock: 7, price: 580, discount: 5 },
        { sellerId: "s2", stock: 4, price: 600, discount: 3 },
      ],
    },
    {
      id: "8",
      seriesName: "Mushoku Tensei: Jobless Reincarnation",
      vol: 1,
      title: "Jobless Reincarnation",
      description:
        "A jobless man reincarnates in a magical world with his memories intact, determined to live a fulfilling life.",
      category: "light novel",
      genres: "Drama",
      image: "https://cdn.myanimelist.net/images/anime/1530/117776.jpg",
      review: "4.9/5 - Deep, emotional, and character-driven.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 705, discount: 7 },
        { sellerId: "s2", stock: 0, price: 720, discount: 5 },
      ],
    },
  ]);

  const [TopManga] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Naruto",
      title: "Naruto: Shippuden Vol. 1",
      description:
        "Follow Naruto Uzumaki as he trains to protect his friends and fulfill his dream of becoming Hokage.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image: "https://cdn.myanimelist.net/images/manga/3/117681.jpg",
      review: "4.8/5 - A legendary shounen adventure.",
      sellers: [
        { sellerId: "s1", stock: 12, price: 1078, discount: 15 },
        { sellerId: "s2", stock: 0, price: 1100, discount: 10 },
      ],
    },
    {
      id: "2",
      seriesName: "Attack on Titan",
      title: "Attack on Titan: Final Season Vol. 1",
      description:
        "The battle between humanity and titans intensifies as secrets are revealed.",
      genres: "Action",
      category: "manga",
      vol: 29,
      image: "https://cdn.myanimelist.net/images/manga/2/37846.jpg",
      review: "4.9/5 - A thrilling and emotional masterpiece.",
      sellers: [
        { sellerId: "s1", stock: 5, price: 1110, discount: 20 },
        { sellerId: "s2", stock: 0, price: 1150, discount: 15 },
      ],
    },
    {
      id: "3",
      seriesName: "Jujutsu Kaisen",
      title: "Jujutsu Kaisen Vol. 10",
      description:
        "Yuji Itadori and his allies face deadly curses in an ever-escalating conflict.",
      genres: "Supernatural",
      category: "manga",
      vol: 10,
      image: "https://cdn.myanimelist.net/images/manga/2/253146.jpg",
      review: "4.7/5 - Dark, intense, and full of action.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 995, discount: 10 },
        { sellerId: "s2", stock: 0, price: 1020, discount: 5 },
      ],
    },
    {
      id: "4",
      seriesName: "Demon Slayer",
      title: "Demon Slayer: Kimetsu no Yaiba Vol. 8",
      description:
        "Tanjiro faces powerful demons while protecting his sister Nezuko.",
      genres: "Action",
      category: "manga",
      vol: 8,
      image: "https://cdn.myanimelist.net/images/anime/1704/106947.jpg",
      review: "4.8/5 - Beautifully drawn and emotionally gripping.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 912, discount: 5 },
        { sellerId: "s2", stock: 0, price: 940, discount: 5 },
      ],
    },
    {
      id: "5",
      seriesName: "My Hero Academia",
      title: "My Hero Academia Vol. 15",
      description:
        "Midoriya and his classmates face dangerous villains in their hero training.",
      genres: "Action",
      category: "manga",
      vol: 15,
      image: "https://cdn.myanimelist.net/images/manga/1/209370.jpg",
      review: "4.6/5 - Fun, inspiring, and action-packed.",
      sellers: [
        { sellerId: "s1", stock: 4, price: 1162, discount: 25 },
        { sellerId: "s2", stock: 0, price: 1190, discount: 20 },
      ],
    },
    {
      id: "6",
      seriesName: "Chainsaw Man",
      title: "Chainsaw Man Vol. 7",
      description:
        "Denji continues his bloody fight against devils in a brutal world.",
      genres: "Horror",
      category: "manga",
      vol: 7,
      image: "https://cdn.myanimelist.net/images/manga/3/216464.jpg",
      review: "4.7/5 - Unique, chaotic, and addictive.",
      sellers: [
        { sellerId: "s1", stock: 6, price: 1036, discount: 15 },
        { sellerId: "s2", stock: 0, price: 1060, discount: 10 },
      ],
    },
    {
      id: "7",
      seriesName: "Tokyo Revengers",
      title: "Tokyo Revengers Vol. 5",
      description:
        "Takemichi travels through time to save his friends and change his future.",
      genres: "Drama",
      category: "manga",
      vol: 5,
      image: "https://cdn.myanimelist.net/images/manga/3/196272.jpg",
      review: "4.6/5 - An emotional rollercoaster with great characters.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 951, discount: 10 },
        { sellerId: "s2", stock: 0, price: 980, discount: 5 },
      ],
    },
    {
      id: "8",
      seriesName: "Spy x Family",
      title: "Spy x Family Vol. 3",
      description:
        "A spy, an assassin, and a telepath form a fake family for a dangerous mission.",
      genres: "Comedy",
      category: "manga",
      vol: 3,
      image: "https://cdn.myanimelist.net/images/manga/3/219741.jpg",
      review: "4.9/5 - Wholesome, funny, and clever.",
      sellers: [
        { sellerId: "s1", stock: 11, price: 912, discount: 5 },
        { sellerId: "s2", stock: 0, price: 940, discount: 5 },
      ],
    },
  ]);

  const [topComics] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Batman",
      title: "Batman: The Killing Joke",
      description:
        "A dark and gritty exploration of the Joker's origins and his twisted relationship with Batman.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image: "https://m.media-amazon.com/images/I/91OjBx3hSNL._SY425_.jpg",
      review: "4.9/5 - A masterpiece of comic storytelling.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 899, discount: 10 },
        { sellerId: "s2", stock: 0, price: 920, discount: 5 },
      ],
    },
    {
      id: "2",
      seriesName: "Spider-Man",
      title: "Spider-Man: Into the Spider-Verse",
      description:
        "Peter Parker meets alternate universe Spider-People in a multiverse-spanning adventure.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/d/90/55b6423472961/clean.jpg",
      review: "4.7/5 - Fun, vibrant, and full of heart.",
      sellers: [
        { sellerId: "s1", stock: 5, price: 799, discount: 15 },
        { sellerId: "s2", stock: 3, price: 820, discount: 10 },
      ],
    },
    {
      id: "3",
      seriesName: "X-Men",
      title: "X-Men: Dark Phoenix Saga",
      description:
        "The X-Men face their most dangerous foe yet when Jean Grey is consumed by the Phoenix Force.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/6/30/58b06d5a1c717/portrait_uncanny.jpg",
      review: "4.8/5 - Epic storytelling and emotional stakes.",
      sellers: [
        { sellerId: "s1", stock: 6, price: 859, discount: 12 },
        { sellerId: "s2", stock: 0, price: 870, discount: 8 },
      ],
    },
    {
      id: "4",
      seriesName: "Superman",
      title: "Superman: Red Son",
      description:
        "An alternate history where Superman lands in the Soviet Union instead of Kansas.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://static.dc.com/dc/files/default_images/1443_400x600.jpg?w=400",
      review: "4.6/5 - A brilliant twist on the Superman mythos.",
      sellers: [
        { sellerId: "s1", stock: 4, price: 780, discount: 10 },
        { sellerId: "s2", stock: 2, price: 795, discount: 5 },
      ],
    },
    {
      id: "5",
      seriesName: "Iron Man",
      title: "Iron Man: Extremis",
      description:
        "Tony Stark faces a deadly new virus that could change the world forever.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/9/b0/5a5fa982d26e4/portrait_uncanny.jpg",
      review: "4.5/5 - A sleek, high-tech reinvention of Iron Man.",
      sellers: [
        { sellerId: "s1", stock: 7, price: 845, discount: 9 },
        { sellerId: "s2", stock: 0, price: 860, discount: 6 },
      ],
    },
    {
      id: "6",
      seriesName: "Watchmen",
      title: "Watchmen: The Complete Edition",
      description:
        "A deconstruction of the superhero genre set in an alternate 1985 America.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://m.media-amazon.com/images/I/51iQFDKwogL._SY445_SX342_.jpg",
      review: "5/5 - A groundbreaking and thought-provoking classic.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 999, discount: 20 },
        { sellerId: "s2", stock: 3, price: 1015, discount: 15 },
      ],
    },
    {
      id: "7",
      seriesName: "The Flash",
      title: "The Flash: Rebirth",
      description:
        "Barry Allen returns to reclaim his mantle as the Fastest Man Alive.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/1/17/The_Flash_Rebirth_%28hardcover_collection%29.jpg",
      review: "4.4/5 - A fast-paced return for a beloved hero.",
      sellers: [
        { sellerId: "s1", stock: 6, price: 735, discount: 13 },
        { sellerId: "s2", stock: 0, price: 750, discount: 8 },
      ],
    },
    {
      id: "8",
      seriesName: "Deadpool",
      title: "Deadpool: Merc With a Mouth",
      description:
        "Deadpool’s outrageous antics take him on a wild mercenary mission.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/8/b0/4bb4137b0e3b7/standard_incredible.jpg",
      review: "4.6/5 - Hilarious, action-packed, and full of chaos.",
      sellers: [
        { sellerId: "s1", stock: 5, price: 770, discount: 11 },
        { sellerId: "s2", stock: 2, price: 785, discount: 7 },
      ],
    },
  ]);

  const [newArrivals] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Naruto",
      title: "Naruto: Shippuden Vol. 1",
      description: "Follow Naruto Uzumaki on his journey to become Hokage.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image: "https://cdn.myanimelist.net/images/manga/3/117681.jpg",
      review: "1045 reviews",
      sellers: [
        { sellerId: "s1", stock: 15, price: 1078, discount: 15 },
        { sellerId: "s2", stock: 0, price: 1090, discount: 10 },
      ],
    },
    {
      id: "2",
      seriesName: "Attack on Titan",
      title: "Attack on Titan: Final Season Vol. 1",
      description: "Humanity fights for survival against terrifying Titans.",
      genres: "Action",
      category: "manga",
      vol: 29,
      image: "https://cdn.myanimelist.net/images/manga/2/37846.jpg",
      review: "892 reviews",
      sellers: [
        { sellerId: "s1", stock: 10, price: 1110, discount: 20 },
        { sellerId: "s2", stock: 0, price: 1125, discount: 15 },
      ],
    },
    {
      id: "3",
      seriesName: "Jujutsu Kaisen",
      title: "Jujutsu Kaisen Vol. 10",
      description: "Yuji Itadori battles curses to save lives.",
      genres: "Fantasy",
      category: "manga",
      vol: 10,
      image: "https://cdn.myanimelist.net/images/manga/2/253146.jpg",
      review: "1345 reviews",
      sellers: [
        { sellerId: "s1", stock: 12, price: 995, discount: 10 },
        { sellerId: "s2", stock: 0, price: 1010, discount: 5 },
      ],
    },
    {
      id: "4",
      seriesName: "Demon Slayer",
      title: "Demon Slayer: Kimetsu no Yaiba Vol. 8",
      description: "Tanjiro Kamado faces demons to save his sister.",
      genres: "Action",
      category: "manga",
      vol: 8,
      image: "https://cdn.myanimelist.net/images/anime/1704/106947.jpg",
      review: "978 reviews",
      sellers: [
        { sellerId: "s1", stock: 20, price: 912, discount: 5 },
        { sellerId: "s2", stock: 0, price: 930, discount: 5 },
      ],
    },
    {
      id: "5",
      seriesName: "My Hero Academia",
      title: "My Hero Academia Vol. 15",
      description: "In a world of heroes, Izuku Midoriya aims to be the best.",
      genres: "Action",
      category: "manga",
      vol: 15,
      image: "https://cdn.myanimelist.net/images/manga/1/209370.jpg",
      review: "1102 reviews",
      sellers: [
        { sellerId: "s1", stock: 8, price: 1162, discount: 25 },
        { sellerId: "s2", stock: 0, price: 1180, discount: 20 },
      ],
    },
    {
      id: "6",
      seriesName: "Chainsaw Man",
      title: "Chainsaw Man Vol. 7",
      description: "Denji hunts devils for survival.",
      genres: "Horror",
      category: "manga",
      vol: 7,
      image: "https://cdn.myanimelist.net/images/manga/3/216464.jpg",
      review: "867 reviews",
      sellers: [
        { sellerId: "s1", stock: 14, price: 1036, discount: 15 },
        { sellerId: "s2", stock: 0, price: 1050, discount: 10 },
      ],
    },
    {
      id: "7",
      seriesName: "Tokyo Revengers",
      title: "Tokyo Revengers Vol. 5",
      description: "A man travels back in time to save his friends.",
      genres: "Drama",
      category: "manga",
      vol: 5,
      image: "https://cdn.myanimelist.net/images/manga/3/196272.jpg",
      review: "745 reviews",
      sellers: [
        { sellerId: "s1", stock: 6, price: 951, discount: 10 },
        { sellerId: "s2", stock: 0, price: 970, discount: 5 },
      ],
    },
    {
      id: "8",
      seriesName: "Spy x Family",
      title: "Spy x Family Vol. 3",
      description: "A spy creates a fake family for a mission.",
      genres: "Comedy",
      category: "manga",
      vol: 3,
      image: "https://cdn.myanimelist.net/images/manga/3/219741.jpg",
      review: "689 reviews",
      sellers: [
        { sellerId: "s1", stock: 11, price: 912, discount: 5 },
        { sellerId: "s2", stock: 0, price: 930, discount: 5 },
      ],
    },
    {
      id: "9",
      seriesName: "Batman",
      title: "Batman: The Killing Joke",
      description: "The Joker and Batman face off in a dark tale.",
      genres: "Action",
      category: "comics",
      vol: 1,
      image: "https://m.media-amazon.com/images/I/91OjBx3hSNL._SY425_.jpg",
      review: "2450 reviews",
      sellers: [
        { sellerId: "s1", stock: 18, price: 899, discount: 10 },
        { sellerId: "s2", stock: 0, price: 910, discount: 5 },
      ],
    },
    {
      id: "10",
      seriesName: "Spider-Man",
      title: "Spider-Man: Into the Spider-Verse",
      description: "Spider-Men from multiple universes unite.",
      genres: "Action",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/d/90/55b6423472961/clean.jpg",
      review: "2100 reviews",
      sellers: [
        { sellerId: "s1", stock: 9, price: 799, discount: 15 },
        { sellerId: "s2", stock: 0, price: 810, discount: 10 },
      ],
    },
    {
      id: "11",
      seriesName: "X-Men",
      title: "X-Men: Dark Phoenix Saga",
      description: "The X-Men face their most dangerous foe yet.",
      genres: "Sci-Fi",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/6/30/58b06d5a1c717/portrait_uncanny.jpg",
      review: "1985 reviews",
      sellers: [
        { sellerId: "s1", stock: 7, price: 859, discount: 12 },
        { sellerId: "s2", stock: 0, price: 870, discount: 8 },
      ],
    },
    {
      id: "12",
      seriesName: "Superman",
      title: "Superman: Red Son",
      description: "An alternate Superman story set in the Soviet Union.",
      genres: "Alternate History",
      category: "comics",
      vol: 1,
      image:
        "https://static.dc.com/dc/files/default_images/1443_400x600.jpg?w=400",
      review: "1720 reviews",
      sellers: [
        { sellerId: "s1", stock: 13, price: 780, discount: 10 },
        { sellerId: "s2", stock: 0, price: 790, discount: 5 },
      ],
    },
    {
      id: "13",
      seriesName: "Iron Man",
      title: "Iron Man: Extremis",
      description: "Tony Stark faces a deadly new virus.",
      genres: "Action",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/9/b0/5a5fa982d26e4/portrait_uncanny.jpg",
      review: "1500 reviews",
      sellers: [
        { sellerId: "s1", stock: 10, price: 845, discount: 9 },
        { sellerId: "s2", stock: 0, price: 855, discount: 5 },
      ],
    },
    {
      id: "14",
      seriesName: "Watchmen",
      title: "Watchmen: The Complete Edition",
      description: "A dark, realistic take on superheroes.",
      genres: "Drama",
      category: "comics",
      vol: 1,
      image:
        "https://m.media-amazon.com/images/I/51iQFDKwogL._SY445_SX342_.jpg",
      review: "2650 reviews",
      sellers: [
        { sellerId: "s1", stock: 8, price: 999, discount: 20 },
        { sellerId: "s2", stock: 0, price: 1010, discount: 15 },
      ],
    },
    {
      id: "15",
      seriesName: "The Flash",
      title: "The Flash: Rebirth",
      description: "Barry Allen returns as The Flash.",
      genres: "Action",
      category: "comics",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/1/17/The_Flash_Rebirth_%28hardcover_collection%29.jpg",
      review: "1380 reviews",
      sellers: [
        { sellerId: "s1", stock: 6, price: 735, discount: 13 },
        { sellerId: "s2", stock: 0, price: 745, discount: 10 },
      ],
    },
    {
      id: "16",
      seriesName: "Deadpool",
      title: "Deadpool: Merc With a Mouth",
      description: "Deadpool unleashes chaos in his own unique style.",
      genres: "Comedy",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/8/b0/4bb4137b0e3b7/standard_incredible.jpg",
      review: "1850 reviews",
      sellers: [
        { sellerId: "s1", stock: 14, price: 770, discount: 11 },
        { sellerId: "s2", stock: 0, price: 780, discount: 8 },
      ],
    },
  ]);

  const [CompleteSeries] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Attack on Titan",
      vol: 34,
      title: "Attack on Titan Complete Box Set",
      description:
        "In a world where humanity lives in cities surrounded by enormous walls to protect themselves from giant humanoid Titans, young Eren Yeager joins the military to fight the Titans after his mother is killed and his hometown is destroyed.",
      category: "Manga",
      genres: "Dark Fantasy, Action, Post-Apocalyptic",
      image:
        "https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "8900",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 6500,
          discount: 15,
        },
      ],
    },
    {
      id: "2",
      seriesName: "Death Note",
      vol: 12,
      title: "Death Note Black Edition Complete",
      description:
        "Light Yagami finds a supernatural notebook that allows him to kill anyone by writing their name while picturing their face. He begins a secret crusade to eliminate criminals, pursued by the mysterious detective L.",
      category: "Manga",
      genres: "Psychological Thriller, Supernatural, Crime",
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/7/72/Death_Note_Characters.jpg/250px-Death_Note_Characters.jpg",
      review: "7200",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3200,
          discount: 10,
        },
      ],
    },
    {
      id: "3",
      seriesName: "Fullmetal Alchemist",
      vol: 27,
      title: "Fullmetal Alchemist Complete Box Set",
      description:
        "Two brothers search for the Philosopher's Stone after an attempt to revive their deceased mother goes horribly wrong, leaving one with a mechanical body and the other missing limbs.",
      category: "Manga",
      genres: "Adventure, Steampunk, Fantasy",
      image:
        "https://m.media-amazon.com/images/M/MV5BNDczZWMyMjEtZDI0ZS00YThjLWE2MjEtNTIxNmVmZDhkNDg5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "6800",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 5400,
          discount: 20,
        },
      ],
    },
    {
      id: "4",
      seriesName: "Naruto",
      vol: 72,
      title: "Naruto Complete Series",
      description:
        "Naruto Uzumaki, a young ninja who seeks recognition from his peers and dreams of becoming the Hokage, the leader of his village. The story follows his growth from a mischievous orphan to a powerful ninja.",
      category: "Manga",
      genres: "Adventure, Martial Arts, Fantasy",
      image:
        "https://m.media-amazon.com/images/M/MV5BZTNjOWI0ZTAtOGY1OS00ZGU0LWEyOWYtMjhkYjdlYmVjMDk2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "15300",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 10500,
          discount: 25,
        },
      ],
    },
    {
      id: "5",
      seriesName: "Demon Slayer",
      vol: 23,
      title: "Demon Slayer Complete Set",
      description:
        "After his family is slaughtered and his sister turned into a demon, Tanjiro Kamado becomes a demon slayer to find a cure for his sister and avenge his family.",
      category: "Manga",
      genres: "Dark Fantasy, Martial Arts, Supernatural",
      image:
        "https://m.media-amazon.com/images/M/MV5BMWU1OGEwNmQtNGM3MS00YTYyLThmYmMtN2FjYzQzNzNmNTE0XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg",
      review: "9700",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 4600,
          discount: 18,
        },
      ],
    },
    {
      id: "6",
      seriesName: "Tokyo Ghoul",
      vol: 30,
      title: "Tokyo Ghoul + Tokyo Ghoul:re Complete",
      description:
        "Ken Kaneki, a college student, becomes a half-ghoul after an encounter with one. He must now navigate the dangerous world of ghouls while trying to retain his humanity.",
      category: "Manga",
      genres: "Dark Fantasy, Horror, Psychological",
      image:
        "https://m.media-amazon.com/images/M/MV5BZWI2NzZhMTItOTM3OS00NjcyLThmN2EtZGZjMjlhYWMwODMzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "8400",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 5900,
          discount: 15,
        },
      ],
    },
    {
      id: "7",
      seriesName: "One Piece",
      vol: 100,
      title: "One Piece Vol. 1-100 Box Collection",
      description:
        "Monkey D. Luffy and his pirate crew explore the Grand Line in search of the world's ultimate treasure, the One Piece, to become the next Pirate King.",
      category: "Manga",
      genres: "Adventure, Fantasy, Comedy",
      image:
        "https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece%2C_Volume_61_Cover_%28Japanese%29.jpg",
      review: "22300",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 15000,
          discount: 10,
        },
      ],
    },
    {
      id: "8",
      seriesName: "Bleach",
      vol: 74,
      title: "Bleach Complete Box Set",
      description:
        "Ichigo Kurosaki gains the powers of a Soul Reaper and must protect humans from evil spirits and guide departed souls to the afterlife.",
      category: "Manga",
      genres: "Supernatural, Action, Adventure",
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/7/72/Bleachanime.png/250px-Bleachanime.png",
      review: "10100",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 11000,
          discount: 22,
        },
      ],
    },
    {
      id: "9",
      seriesName: "Dragon Ball Z",
      vol: 26,
      title: "Dragon Ball Z Complete Edition",
      description:
        "Goku and his friends defend Earth against extraterrestrial enemies including powerful Saiyans, androids, and magical creatures.",
      category: "Manga",
      genres: "Martial Arts, Adventure, Science Fiction",
      image:
        "https://m.media-amazon.com/images/M/MV5BN2VlNTdlMzQtYzE5OC00YmYwLTgyZTItYjEzMWY0ZDNjMTJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "7600",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 5200,
          discount: 12,
        },
      ],
    },
    {
      id: "10",
      seriesName: "Spy x Family",
      vol: 12,
      title: "Spy x Family Complete Vol. 1–12",
      description:
        "A spy forms a fake family to complete a mission, unaware that his 'wife' is an assassin and 'daughter' is a telepath in this action-comedy series.",
      category: "Manga",
      genres: "Action, Comedy, Slice of Life",
      image:
        "https://m.media-amazon.com/images/I/81eVcxUwfRL._UF1000,1000_QL80_.jpg",
      review: "4500",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3000,
          discount: 8,
        },
      ],
    },
    {
      id: "11",
      seriesName: "No Game No Life",
      vol: 10,
      title: "No Game No Life Complete Set",
      description:
        "Two genius siblings are transported to a world where all conflicts are resolved through games, and they aim to conquer the sixteen races and challenge the god of this world.",
      category: "Light Novel",
      genres: "Fantasy, Adventure, Comedy",
      image: "https://cdn2.penguin.com.au/covers/original/9781626920798.jpg",
      review: "3200",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 2600,
          discount: 10,
        },
      ],
    },
    {
      id: "12",
      seriesName: "That Time I Got Reincarnated as a Slime",
      vol: 22,
      title: "Tensei Shitara Slime Datta Ken Complete",
      description:
        "A man is killed and reincarnated in a fantasy world as a slime with unique powers, building a nation of monsters and becoming one of the most powerful beings in the world.",
      category: "Light Novel",
      genres: "Isekai, Fantasy, Adventure",
      image:
        "https://m.media-amazon.com/images/M/MV5BOTczMjM3MDUtYmZjMC00YzZhLWE4ODQtNjg5YWU4NTJjNzY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "5600",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 4800,
          discount: 15,
        },
      ],
    },
    {
      id: "13",
      seriesName: "Konosuba: God's Blessing on This Wonderful World!",
      vol: 17,
      title: "Konosuba Complete Collection",
      description:
        "After dying a laughable death, Kazuma Sato is sent to a fantasy world where he forms a dysfunctional party with a goddess, a masochistic knight, and an explosion-obsessed mage.",
      category: "Light Novel",
      genres: "Fantasy, Comedy, Parody",
      image:
        "https://m.media-amazon.com/images/M/MV5BNTQ5NzJjMjgtNDliNC00YTdmLWJiOTQtYWRiMzY4OWU5NGQ3XkEyXkFqcGc@._V1_.jpg",
      review: "4100",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3500,
          discount: 10,
        },
      ],
    },
    {
      id: "14",
      seriesName: "The Rising of the Shield Hero",
      vol: 22,
      title: "Shield Hero Complete Series",
      description:
        "Summoned to another world as the Shield Hero, Naofumi Iwatani is betrayed and must rise from his outcast status to save the world from waves of catastrophe.",
      category: "Light Novel",
      genres: "Isekai, Fantasy, Drama",
      image:
        "https://m.media-amazon.com/images/M/MV5BZjc4ZGZkNjMtZTRkYS00Mjk4LTgwMzAtMzg1MWZlZjcxNDRhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "3700",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 4400,
          discount: 12,
        },
      ],
    },
    {
      id: "15",
      seriesName: "Re:Zero - Starting Life in Another World",
      vol: 33,
      title: "Re:Zero Complete Series",
      description:
        "Subaru Natsuki is transported to another world where he gains the ability to return from death, using this power to protect those he cares about.",
      category: "Light Novel",
      genres: "Isekai, Psychological, Dark Fantasy",
      image:
        "https://m.media-amazon.com/images/S/pv-target-images/a2e155cde2d8de89506c69a4351b93c8522b90acadafaf1406bc46cbc65fbd36.jpg",
      review: "6900",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 6200,
          discount: 8,
        },
      ],
    },
    {
      id: "16",
      seriesName: "Overlord",
      vol: 18,
      title: "Overlord Complete Collection",
      description:
        "A veteran MMORPG player finds himself trapped in the game world as his powerful skeletal avatar, ruling over the NPCs who have gained sentience.",
      category: "Light Novel",
      genres: "Dark Fantasy, Isekai, Adventure",
      image:
        "https://m.media-amazon.com/images/I/81cI9woulbL._UF1000,1000_QL80_.jpg",
      review: "5200",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3900,
          discount: 10,
        },
      ],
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
