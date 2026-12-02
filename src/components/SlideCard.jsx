import { versionsLabels } from "../data/labels";

export const SlideCard = ({ onClick, item, position, currentConfig }) => {
  return (
    <div
      className={`absolute inset-0 transition-all duration-500 ease-in-out motion-reduce:transition-none ${currentConfig.scale} ${currentConfig.zIndex} ${currentConfig.translate} ${currentConfig.visibility} `}
    >
      <img
        src={item.poster}
        alt={item.translatedTitle}
        width={240}
        height={320}
        className={`object-cover w-full h-full rounded-2xl shadow-2xl`}
        onClick={onClick}
        loading={position === 0 ? "eager" : "lazy"}
        fetchPriority={position === 0 ? "high" : "auto"}
      />
      {position === 0 && (
        <div className="absolute top-3 right-3 rounded-full text-xs px-2 py-0.5 bg-(--green-color) text-(--carts-color) pointer-events-none">
          {item.versions
            .slice(0, 2)
            .map((item) => {
              return versionsLabels[item] ? versionsLabels[item] : item;
            })
            .join(" - ")}
        </div>
      )}
      {position === 0 && item.imdb && (
        <div className="absolute bottom-3 right-3 rounded-full text-xs px-2 pt-1 bg-(--green-color) text-(--carts-color) pointer-events-none">
          {item.imdb}
        </div>
      )}
    </div>
  );
};
