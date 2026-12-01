import { genresLabels } from "../data/labels";

export const SlideInfo = ({ activeItem }) => {
  return (
    <div className="text-center flex flex-col gap-1 mt-2">
      <div>
        <h1 className="text-(--main-color-text) text-[clamp(1.5rem,4.2dvh,2rem)] font-bold">
          {activeItem.translatedTitle}
        </h1>
      </div>
      <div>
        <span className="font-light text-(--green-color) text-[clamp(1rem,3dvh,1.5rem)]">
          {activeItem.title}
        </span>
      </div>
      <div className="text-(--green-color) text-[clamp(.625rem,1.7dvh,.825rem)] font-extralight">
        <span className="">
          ژانر :{" "}
          {activeItem.genres
            .slice(0, 2)
            .map((item) => {
              return genresLabels[item] ? genresLabels[item] : item;
            })
            .join(" / ")}
        </span>
      </div>
    </div>
  );
};
