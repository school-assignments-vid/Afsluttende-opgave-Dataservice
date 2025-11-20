"use client";

import React from "react";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";

type CarouselItem = {
  _id: string;
  author: string;
  content: string;
};

type CarouselItems = CarouselItem[];

type CarouselApi = UseEmblaCarouselType[1];

export function Carousel({ items }: { items: CarouselItems }) {
  const [carouselRef, api] = useEmblaCarousel({
    axis: "x",
    loop: true,
    dragFree: false,
    containScroll: "trimSnaps",
  });
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const scrollTo = React.useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api]
  );

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  React.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);

    return () => {
      api?.off("select", onSelect);
      api?.off("reInit", onSelect);
    };
  }, [api, onSelect]);

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div
      onKeyDownCapture={handleKeyDown}
      className="relative w-full h-full rounded-lg py-8 px-12"
      role="region"
      aria-roledescription="carousel"
      tabIndex={0}
    >
      <div ref={carouselRef} className="overflow-hidden h-full">
        <div className="flex -ml-4 h-full min-h-[250px]">
          {items.map((entry, index) => (
            <div key={index} className="shrink-0 w-full pl-4">
              <div className="p-6 h-full flex flex-col justify-center items-center text-center max-w-4xl mx-auto">
                <blockquote className="italic text-white text-3xl font-light leading-relaxed">
                  &quot;{entry.content}&quot;
                </blockquote>
                <p className="mt-8 pt-4 border-t border-white/30 font-semibold text-white text-lg">
                  {entry.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 w-fit mx-auto p-2">
        {items.map((_, index) => (
          <button
            key={index}
            className={`size-2 rounded-full transition-colors ${
              index === selectedIndex ? "bg-white" : "bg-white/40"
            }`}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
