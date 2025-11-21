"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { IconQuoteFilled } from "@tabler/icons-react";

interface TestimonialData {
  _id: string;
  author: string;
  content: string;
}

export function Carousel({ data }: { data: TestimonialData[] }) {
  const [viewportRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  const scrollPrev = React.useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = React.useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );

  const handleKeyboardNav = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  if (!data?.length) return null;

  return (
    <section
      className="w-full max-w-5xl mx-auto px-4 py-12"
      onKeyDown={handleKeyboardNav}
      tabIndex={0}
      aria-label="Testimonials Carousel"
    >
      <div
        className="overflow-hidden cursor-grab active:cursor-grabbing"
        ref={viewportRef}
      >
        <div className="flex touch-pan-y">
          {data.map((item) => (
            <div
              className="flex-[0_0_100%] min-w-0 pl-0 relative"
              key={item._id}
            >
              <div className="p-8 md:p-12 flex flex-col items-center justify-center min-h-[300px]">
                <IconQuoteFilled className="w-10 h-10 text-white mb-6" />

                <p className="text-xl md:text-2xl font-medium text-white text-center leading-relaxed max-w-2xl select-none">
                  {item.content}
                </p>

                <div className="mt-8 flex flex-col items-center select-none">
                  <div className="w-12 h-1 bg-white rounded-full mb-4" />
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {item.author}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
