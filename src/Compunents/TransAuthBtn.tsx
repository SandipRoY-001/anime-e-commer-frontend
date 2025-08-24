import React from "react";

interface Iprops {
  imgUrl: string;
  classname?: string;
  alt: string;
}
const TranspAuthBtn: React.FC<Iprops> = ({ imgUrl, classname, alt }) => {
  return (
    <button
      type="button"
      className={`p-2 w-[4rem] outline-none bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 active:bg-white/50 border border-gray-500 ${classname}`}
    >
      <img
        loading="lazy"
        className="mx-auto h-full object-cover"
        src={imgUrl}
        alt={alt}
      />
    </button>
  );
};

export default TranspAuthBtn;
