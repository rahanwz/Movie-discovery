import { sliderItems } from "../data/slides";
import { Header } from "./Header";
import { useRef, useState } from "react";
import { SlideInfo } from "./SlideInfo";
import { SlideCard } from "./SlideCard";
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
    }
    touchRef.current = null;
  };
  function handleCancel() {
    touchRef.current = null;
  }

  const activeItem = sliderItems[activeIndex];

  return (
    <>
      <div className="flex flex-col min-h-dvh overflow-x-clip pb-25">
        <Header />
        <div className="flex flex-1 flex-col items-center gap-2 justify-center">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleCancel}
            className="relative h-[50dvh] touch-pan-y shrink-0 aspect-3.5/5"
          >
            {sliderItems.map((filmItem, index) => {
              const position =
                (index - activeIndex + sliderItems.length) % sliderItems.length;

              const currentConfig = getStyle(position);
              return (
                <SlideCard
                  item={filmItem}
                  key={filmItem.id}
                  position={position}
                  currentConfig={currentConfig}
                  onClick={() => setActiveIndex(index)}
                />
              );
            })}
          </div>

          <SlideInfo activeItem={activeItem} />
        </div>
      </div>
    </>
  );
};

export default HeroSlider;
