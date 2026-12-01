import { sliderItems } from "../data/slides";
import { versionsLabels } from "../data/labels";
import { Header } from "./Header";
import { useRef, useState } from "react";
import { SlideInfo } from "./SlideInfo";
const SLIDE_CONFIG = {
  center: {
    scale: "scale-100",
    zIndex: "z-50",
    translate: "translate-x-[0%]",
    visibility: "visible",
  },
  right1: {
    scale: "scale-90",
    zIndex: "z-40",
    translate: "translate-x-[18%]",
    visibility: "visible",
  },
  right2: {
    scale: "scale-80",
    zIndex: "z-30",
    translate: "translate-x-[38%]",
    visibility: "visible",
  },
  left1: {
    scale: "scale-90",
    zIndex: "z-40",
    translate: "-translate-x-[18%]",
    visibility: "visible",
  },
  left2: {
    scale: "scale-80",
    zIndex: "z-30",
    translate: "-translate-x-[38%]",
    visibility: "visible",
  },
  hidden: {
    scale: "scale-50",
    zIndex: "z-0",
    translate: "translate-x-[0%]",
    visibility: "invisible",
  },
};

function getStyle(pos, n = sliderItems.length) {
  if (pos === 0) return SLIDE_CONFIG.center;
  if (pos === 1) return SLIDE_CONFIG.right1;
  if (pos === 2) return SLIDE_CONFIG.right2;
  if (pos === n - 2) return SLIDE_CONFIG.left2;
  if (pos === n - 1) return SLIDE_CONFIG.left1;
  return SLIDE_CONFIG.hidden;
}
const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchRef = useRef(null);
  const SWIPE_THRESHOLD = 50;

  const handleTouchStart = (e) => {
    touchRef.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchRef.current - touchEndX;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % sliderItems.length);
      } else {
        setActiveIndex(
          (prev) => (prev - 1 + sliderItems.length) % sliderItems.length,
        );
      }
      touchRef.current = null;
    }
  };
  const activeItem = sliderItems[activeIndex];

  return (
    <>
      <div className="flex flex-col min-h-dvh overflow-x-clip pb-25">
        <Header />
        <div className="flex flex-1 flex-col items-center gap-2 justify-center">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative h-[50dvh] touch-pan-y shrink-0 aspect-3.5/5"
          >
            <div className="absolute top-3 right-3 z-90 rounded-full text-xs px-2 py-0.5 bg-(--green-color) text-(--carts-color) pointer-events-none">
              {activeItem.versions
                .slice(0, 2)
                .map((item) => {
                  return versionsLabels[item] ? versionsLabels[item] : item;
                })
                .join(" - ")}
            </div>
            <div className="absolute bottom-3 right-3 z-90 rounded-full text-xs px-2 pt-1 bg-(--green-color) text-(--carts-color) pointer-events-none">
              {activeItem.imdb}
            </div>
            {sliderItems.map((item, index) => {
              const position =
                (index - activeIndex + sliderItems.length) % sliderItems.length;

              const currentConfig = getStyle(position);
              return (
                <img
                  src={item.poster}
                  alt={item.translatedTitle}
                  width={240}
                  height={320}
                  key={item.id}
                  className={`${currentConfig.scale} ${currentConfig.zIndex} ${currentConfig.translate} ${currentConfig.visibility} object-cover w-full h-full rounded-2xl shadow-2xl absolute transition-all duration-500 ease-in-out motion-reduce:transition-none`}
                  onClick={() => setActiveIndex(index)}
                  loading={position === 0 ? "eager" : "lazy"}
                  fetchPriority={position === 0 ? "high" : "auto"}
                />
              );
            })}
          </div>
          <SlideInfo activeItem={activeItem} />
          {/* <div className="text-center flex flex-col gap-1 mt-2">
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
          </div> */}
        </div>
      </div>
    </>
  );
};

export default HeroSlider;
