import {
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
} from "react";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router";
import {
  ListFilterPlus,
  FunnelPlus,
  ChevronDown,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  CircleOff,
  PartyPopper,
  ArrowDownNarrowWide,
  ArrowUpWideNarrow,
  Check,
  X,
} from "lucide-react";
import ProductCards from "../Compunents/ProductCards";
import { useGetProductsQuery } from "../services/backendProducts";
import { motion } from "motion/react";
import { useUser } from "@clerk/clerk-react";
import toast from "react-hot-toast";
const AnimeLoader = lazy(() => import("./LoadingPage"));

const Products = () => {
  const { isLoaded, user } = useUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const params = useParams();
  const wishlistArray = (user?.unsafeMetadata?.wishlist as string[]) || [];
  const bagItemsArray = (user?.unsafeMetadata?.bagitems as string[]) || [];
  // fatching data
  const queryString = `${
    params.category
      ? `category=${params.category.toString().toLowerCase()}&`
      : ""
  }${searchParams.toString().toLowerCase()}`;

  const { data, isLoading } = useGetProductsQuery(queryString, {
    refetchOnMountOrArgChange: true,
  });

  const navigate = useNavigate();
  const location = useLocation();
  const [urlGenresQuery, setUrlGenresQuery] = useState<string[]>([]);

  const [sortBy, setSortBy] = useState<{
    showMenu: boolean;
    value: "" | "populerSeries" | "lowToHigh" | "highToLow";
  }>({
    showMenu: false,
    value: "",
  });

  const [filter, setFilter] = useState<{
    showMenu: boolean;
    value: "category" | "genres" | "price";
  }>({
    showMenu: false,
    value: "category",
  });

  const filterProducts = useMemo(() => {
    if (!data?.products) return [];

    return data.products.slice().sort((a, b) => {
      switch (sortBy.value) {
        case "highToLow": {
          const aSeller = a.sellers.find((s) => s.stock > 0) || a.sellers[0];
          const bSeller = b.sellers.find((s) => s.stock > 0) || b.sellers[0];
          const aPrice = aSeller?.price || 0;
          const bPrice = bSeller?.price || 0;
          return bPrice - aPrice;
        }
        case "lowToHigh": {
          const aSeller = a.sellers.find((s) => s.stock > 0) || a.sellers[0];
          const bSeller = b.sellers.find((s) => s.stock > 0) || b.sellers[0];
          const aPrice = aSeller?.price || 0;
          const bPrice = bSeller?.price || 0;
          return aPrice - bPrice;
        }
        default:
          return 0;
      }
    });
  }, [data?.products, sortBy.value]);

  const [isAddingToWishlist, setIsAddingToWishlist] = useState<boolean>(false);

  const currentPage = data?.nextPage || 1;

  useEffect(() => {
    const genres = searchParams.get("genres")?.split(",") || [];
    setUrlGenresQuery(genres);
  }, [searchParams]);

  const handleGenresCheckBox = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setUrlGenresQuery((prev) => {
        const next = prev.includes(e.target.value)
          ? prev
          : [...prev, e.target.value];
        searchParams.set("genres", next.join(","));
        searchParams.set("page", "1");
        setSearchParams(searchParams);
        return next;
      });
    } else {
      setUrlGenresQuery((prev) => {
        const next = prev.filter((g) => g !== e.target.value);
        next.length > 0
          ? searchParams.set("genres", next.join(","))
          : searchParams.delete("genres");
        searchParams.set("page", "1");
        setSearchParams(searchParams);
        return next;
      });
    }
  };

  const handleAddToWishlist = useCallback(
    async (_id: string) => {
      if (!isLoaded) return;
      if (!user) {
        return navigate("/login", {
          state: { pathName: location.pathname.toString() },
          replace: true,
        });
      }
      if (isAddingToWishlist) return;

      try {
        setIsAddingToWishlist(true);

        if (wishlistArray?.includes(_id)) {
          return toast.error("Already in wishlist");
        }
        if (bagItemsArray?.includes(_id)) {
          return toast.error("Already in Bag");
        }

        const res = await user.update({
          unsafeMetadata: {
            ...user.unsafeMetadata,
            wishlist:
              wishlistArray?.length > 0 ? [...wishlistArray, _id] : [_id],
          },
        });

        if (res) {
          toast.success("Added to wishlist");
        }
      } catch (error: any) {
        if (error.errors && Array.isArray(error.errors)) {
          error.errors.forEach((err: any) => {
            toast.error(err.message || "Something went wrong");
          });
        } else {
          toast.error(error.message || "Unexpected error occurred");
        }
      } finally {
        setIsAddingToWishlist(false);
      }
    },
    [isLoaded, user, isAddingToWishlist, navigate]
  );

  if (!isLoaded) return <AnimeLoader />;
  if (isLoading) return <AnimeLoader />;
  if (!data?.products || data.products.length === 0) {
    return <p className="mt-4">error page..</p>;
  }

  return (
    <main className="h-max">
      {/* display navigation */}
      <motion.section
        className=" hidden md:block mt-6 mb-4 px-14 text-texts"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p className="text-sm">
          <span className="font-semibold text-texts/70">Home {">"}</span>{" "}
          {params.category && (
            <span
              className={`${
                urlGenresQuery.length > 0
                  ? "text-texts/70 fonst-semibold"
                  : "text-accent font-bold"
              }`}
            >
              {params.category} {urlGenresQuery.length > 0 && ">"}
            </span>
          )}{" "}
          {urlGenresQuery.length > 0 && (
            <span className="font-bold text-accent">
              {urlGenresQuery.join(" > ")}
            </span>
          )}
        </p>
      </motion.section>
      {/* display numbers of products found  */}
      {data?.total && (
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="my-4 px-14 text-xs text-texts font-normal">
            {params.geners ? (
              <span className="font-bold text-base text-primaryColor">
                {params.geners}
              </span>
            ) : (
              <span className="font-bold text-base text-primaryColor">
                {params.category} -
              </span>
            )}{" "}
            {data.total} items
          </p>
        </motion.section>
      )}

      {/* splite con */}
      <section className="flex max-xl:flex-col items-start">
        {/* filter Con */}
        <motion.aside
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeIn" }}
          className=" w-[20%] hidden xl:block "
        >
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="py-[0.3rem] px-8 font-bold text-lg text-primaryColor border-b border-gray-300 dark:border-gray-500"
          >
            Filters
          </motion.h2>
          {/* genres filter con */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="px-6 pb-2 text-xs text-texts font-semibold border-b border-r border-gray-300 dark:border-gray-500"
          >
            <h3 className="p-2 text-sm font-bold text-primaryColor">Genres</h3>
            <div className="space-y-3">
              {data?.genres?.length ? (
                data?.genres?.map((genres, i) => (
                  <motion.label
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    key={genres}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      value={genres}
                      checked={urlGenresQuery.some(
                        (str) =>
                          str.toString().toUpperCase() ===
                          genres.toString().toUpperCase()
                      )}
                      className="mr-2 accent-violet-800 w-4 h-4 outline-none"
                      type="checkbox"
                      onChange={handleGenresCheckBox}
                    />
                    {genres}
                  </motion.label>
                ))
              ) : (
                <div className="text-black">no product found</div>
              )}
            </div>
          </motion.section>
          {/* price range */}
          <section className="px-6 pb-2 text-sm border-b border-r border-gray-300  dark:border-gray-500">
            <h3 className="p-2 font-semibold text-violet-600">Price Range</h3>
            <div className="h-[5px] my-4 rounded-md bg-gray-400">
              <div className="h-full bg-violet-500 rounded-md"></div>
            </div>
          </section>
        </motion.aside>
        {/* mobile filter Con */}
        <aside className="xl:hidden sticky z-50 top-[93.5%] bg-white dark:bg-[#1b1b1b] w-full">
          {/* hidden Con visible on onclick */}
          {/* sortby Con */}
          {sortBy.showMenu && (
            <section
              className="h-[100dvh] w-full absolute bottom-0 bg-black/50"
              onClick={() =>
                setSortBy((prev) => ({ ...prev, showMenu: !prev.showMenu }))
              }
            >
              <div className=" h-full relative top-[50%] bg-white dark:bg-[#1b1b1b]">
                <h4 className="flex items-center gap-2 p-2 text-sm text-violet-600 font-semibold border-b border-gray-400 dark:border-gray-500">
                  <ListFilterPlus />
                  Sort By
                </h4>
                <ul className="p-2 text-sm space-y-4 grid w-max">
                  <li
                    className={`${
                      sortBy.value === ""
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "" }))
                    }
                  >
                    <CircleOff size={16} />
                    None
                  </li>
                  <li
                    className={`${
                      sortBy.value === "populerSeries"
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({
                        ...prev,
                        value: "populerSeries",
                      }))
                    }
                  >
                    <PartyPopper size={16} />
                    Populer serices
                  </li>
                  <li
                    className={`${
                      sortBy.value === "lowToHigh"
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold  cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "lowToHigh" }))
                    }
                  >
                    <ArrowDownNarrowWide size={16} />
                    Low to High
                  </li>
                  <li
                    className={`${
                      sortBy.value === "highToLow"
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold  cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "highToLow" }))
                    }
                  >
                    <ArrowUpWideNarrow size={16} />
                    High to Low
                  </li>
                </ul>
              </div>
            </section>
          )}
          {/* filter Con */}
          {filter.showMenu && (
            <section
              className="h-[100dvh] w-full absolute bottom-0 bg-black/50"
              onClick={() =>
                setFilter((prev) => ({ ...prev, showMenu: !prev.showMenu }))
              }
            >
              <div className=" h-[50%] relative top-[50%] bg-white dark:bg-[#1b1b1b]">
                <h4 className="flex items-center gap-2 p-2 text-violet-600 font-semibold border-b border-gray-400 dark:border-gray-500">
                  <FunnelPlus />
                  Filter
                </h4>
                <section className="h-[90%] w-full grid gap-0 grid-cols-[30%_70%]">
                  <ul
                    className="text-sm space-y-1 grid grid-rows-3 bg-black/30 border-gray-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <li
                      className={`${
                        filter.value === "category"
                          ? "bg-white dark:bg-[#1b1b1b] text-violet-600 font-semibold "
                          : ""
                      } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center justify-center`}
                      onClick={() =>
                        setFilter((prev) => ({ ...prev, value: "category" }))
                      }
                    >
                      Category
                    </li>
                    <li
                      className={`${
                        filter.value === "genres"
                          ? "bg-white dark:bg-[#1b1b1b] text-violet-600 font-semibold "
                          : ""
                      } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center justify-center gap-2`}
                      onClick={() =>
                        setFilter((prev) => ({
                          ...prev,
                          value: "genres",
                        }))
                      }
                    >
                      geners
                    </li>
                    <li
                      className={`${
                        filter.value === "price"
                          ? "bg-white dark:bg-[#1b1b1b] text-violet-600 font-semibold "
                          : ""
                      } hover:text-violet-600 hover:font-semibold  cursor-pointer flex items-center justify-center gap-2`}
                      onClick={() =>
                        setFilter((prev) => ({ ...prev, value: "price" }))
                      }
                    >
                      price
                    </li>
                  </ul>
                  {filter.value === "category" && (
                    <div
                      className="text-sm p-6 space-y-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <p
                        className={`${
                          params.category === "lightnoval"
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/lightnoval")}
                      >
                        <Check size={16} />
                        Light Novels
                      </p>
                      <p
                        className={`${
                          params.category === "manga"
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/manga")}
                      >
                        <Check size={16} /> Manga
                      </p>
                      <p
                        className={`${
                          params.category === "comics"
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/comics")}
                      >
                        <Check size={16} />
                        Comices
                      </p>
                    </div>
                  )}
                  {filter.value === "genres" && (
                    <div
                      className="text-sm py-6 px-4 space-y-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <label
                        className={`${
                          urlGenresQuery.some((value) => value === "action")
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/lightnoval")}
                      >
                        <input
                          className="h-4 w-4 accent-violet-800 border-none"
                          type="checkbox"
                          value={"action"}
                          checked={urlGenresQuery.some(
                            (value) => value === "action"
                          )}
                          onChange={handleGenresCheckBox}
                        />
                        Action
                      </label>

                      <label
                        className={`${
                          urlGenresQuery.some((value) => value === "comedy")
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/manga")}
                      >
                        <input
                          className="h-4 w-4 accent-violet-800 border-none"
                          type="checkbox"
                          value={"comedy"}
                          checked={urlGenresQuery.some(
                            (value) => value === "comedy"
                          )}
                          onChange={handleGenresCheckBox}
                        />
                        Comedy
                      </label>
                      <label
                        className={`${
                          urlGenresQuery.some(
                            (value) => value === "sliceoflife"
                          )
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => {}}
                      >
                        <input
                          className="h-4 w-4 accent-violet-800 border-none"
                          type="checkbox"
                          value={"sliceoflife"}
                          checked={urlGenresQuery.some(
                            (value) => value === "sliceoflife"
                          )}
                          onChange={handleGenresCheckBox}
                        />
                        Slice of Life
                      </label>
                    </div>
                  )}
                </section>
              </div>
            </section>
          )}

          <div className="grid grid-cols-2">
            <button
              className="outline-none flex items-center justify-center gap-2 p-2 text-violet-600 dark:text-violet-500 text-center font-bold border border-r-0 border-gray-400 dark:border-gray-500"
              onClick={() => setSortBy((prev) => ({ ...prev, showMenu: true }))}
            >
              Sort
              <ListFilterPlus size={17} />
            </button>
            <button
              className="outline-none flex items-center justify-center gap-2 p-2 text-violet-600 dark:text-violet-500 text-center font-bold border border-gray-400 dark:border-gray-500"
              onClick={() => setFilter((prev) => ({ ...prev, showMenu: true }))}
            >
              Filter
              <FunnelPlus size={16} />
            </button>
          </div>
        </aside>

        {/* products Con */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeIn" }}
          className="w-full xl:w-[80%]"
        >
          {/* filter buttons & sortby button con */}
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="hidden xl:flex items-center justify-between px-8 border-b border-gray-300 dark:border-gray-500"
          >
            {/* filter con */}
            <div>
              <span className="font-medium text-sm text-primaryColor cursor-default">
                Remove Filters :{" "}
                {[...searchParams.keys()].map((key, i) => (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="mx-2 py-1.5 px-3 text-xs text-secondaryColor font-semibold rounded-full bg-gray-100 hover:bg-primaryColor/20  dark:bg-[#1b1b1b]"
                    key={i}
                  >
                    {key}{" "}
                    <X
                      className="inline font-normal cursor-pointer"
                      size={14}
                      onClick={() => {
                        const newParams = new URLSearchParams(searchParams);
                        newParams.delete(key);
                        setSearchParams(newParams);
                      }}
                    />
                  </motion.span>
                ))}
              </span>
            </div>
            {/* custom sort by button, list  */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative min-w-[12rem] py-2 px-4 text-sm border border-gray-300 text-white bg-primaryColor hover:cursor-pointer"
              onClick={() =>
                setSortBy((prev) => ({ ...prev, showMenu: !prev.showMenu }))
              }
              onMouseLeave={() =>
                setSortBy((prev) => ({ ...prev, showMenu: false }))
              }
            >
              <button
                className="w-full flex items-center border-none outline-none"
                type="button"
              >
                <ListFilterPlus
                  className="inline-block mr-1"
                  size={15}
                  strokeWidth={2.5}
                />{" "}
                sort by :
                <span className="ml-1 font-semibold">
                  {sortBy.value !== "" ? sortBy.value : "none"}
                </span>
                <ChevronDown
                  className="inline-block ml-auto"
                  strokeWidth={2.5}
                  size={16}
                />
              </button>
              {sortBy.showMenu && (
                <div
                  className="w-full flex flex-col absolute top-full z-50 right-0 whitespace-nowrap text-texts dark:text-gray-400 bg-white/60 dark:bg-[#1b1b1b]/60 backdrop-blur-sm border border-primaryColor"
                  onMouseLeave={() =>
                    setSortBy((prev) => ({ ...prev, showMenu: !prev.showMenu }))
                  }
                >
                  {" "}
                  <span
                    className={`p-2 hover:bg-primaryColor/70 hover:text-white hover:font-semibold ${
                      sortBy.value === "" ? "font-bold text-secondaryColor" : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "" }))
                    }
                  >
                    none
                  </span>
                  <span
                    className={`p-2 hover:bg-primaryColor/70 hover:text-white hover:font-semibold ${
                      sortBy.value === "populerSeries"
                        ? "font-bold text-secondaryColor"
                        : ""
                    }`}
                    defaultValue={"Popular Series"}
                    onClick={() =>
                      setSortBy((prev) => ({
                        ...prev,
                        value: "populerSeries",
                      }))
                    }
                  >
                    Popular Series
                  </span>
                  <span
                    className={`p-2 hover:bg-primaryColor/70 hover:text-white hover:font-semibold ${
                      sortBy.value === "lowToHigh"
                        ? "font-bold text-secondaryColor"
                        : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "lowToHigh" }))
                    }
                  >
                    low to high
                  </span>
                  <span
                    className={`p-2 hover:bg-primaryColor/70 hover:text-white hover:font-semibold ${
                      sortBy.value === "highToLow"
                        ? "font-bold text-secondaryColor"
                        : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "highToLow" }))
                    }
                  >
                    high to low
                  </span>
                </div>
              )}
            </motion.div>
          </motion.section>
          {/* display Products Cards Con */}
          <motion.section
            className="xl:p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              staggerChildren: 0.1,
              duration: 0.6,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            {data?.products &&
              filterProducts.map((obj, i) => (
                <ProductCards
                  key={i}
                  product={obj}
                  wishlistItems={wishlistArray}
                  handleAddToWishlist={handleAddToWishlist}
                  isAddingToWishlist={isAddingToWishlist}
                />
              ))}
          </motion.section>

          {/* pagination */}
          <section className="hidden xl:flex items-center justify-center py-10 border-t border-gray-300 dark:border-gray-500 gap-8 ">
            <button
              className="p-2 disabled:text-gray-500 disabled:cursor-not-allowed flex items-center"
              disabled={currentPage <= 1}
              onClick={() => {
                if (currentPage > 1) {
                  const newPramas = searchParams;
                  newPramas.set("page", String(1));
                  setSearchParams(newPramas);
                }
              }}
            >
              <ChevronsLeft className="inline-block" />
              Page 1
            </button>
            <button
              className="p-2 disabled:text-gray-500 disabled:cursor-not-allowed font-semibold  flex items-center border border-gray-300 dark:border-gray-500"
              disabled={currentPage <= 1}
              onClick={() => {
                if (currentPage > 1) {
                  const newPramas = searchParams;
                  newPramas.set("page", String(currentPage - 1));
                  setSearchParams(newPramas);
                }
              }}
            >
              <ChevronLeft className="inline-block" />
              Previous
            </button>
            <span className="text-xs font-semibold mx-8">
              {currentPage} of {data?.totalPages}
            </span>
            <button
              className="p-2 flex items-center border border-gray-300 dark:border-gray-500 font-bold disabled:text-gray-500 disabled:cursor-not-allowed"
              disabled={data?.nextPage === data?.totalPages}
              onClick={() => {
                const newParams = searchParams;
                newParams.set("page", String(currentPage + 1));
                setSearchParams(newParams);
              }}
            >
              Next <ChevronRight className="inline-block " />
            </button>
          </section>
        </motion.section>
      </section>
    </main>
  );
};

export default Products;
