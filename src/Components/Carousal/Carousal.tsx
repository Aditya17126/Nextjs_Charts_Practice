"use client";
import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import styles from "./carousal.module.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  children: React.ReactNode[];
  slidesPerView?: number;
}

const Carousal: React.FC<CarouselProps> = ({ children, slidesPerView = 2 }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
  });

  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback((api: ReturnType<typeof useEmblaCarousel>[1]) => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
    setPrevBtnDisabled(!api.canScrollPrev());
    setNextBtnDisabled(!api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onSelect]);

  // Group children into slides, respecting full-width children
  const slides: { items: React.ReactNode[]; full: boolean }[] = [];
  let buffer: React.ReactNode[] = [];

  const flushBuffer = () => {
    if (buffer.length > 0) {
      slides.push({ items: [...buffer], full: false });
      buffer = [];
    }
  };

  for (let i = 0; i < children.length; i++) {
    const child = children[i] as React.ReactElement;
    const isFullSlide = child?.props?.["data-full-slide"] === true;

    if (isFullSlide) {
      flushBuffer();
      slides.push({ items: [child], full: true });
    } else {
      buffer.push(child);
      if (buffer.length === slidesPerView) {
        flushBuffer();
      }
    }
  }
  flushBuffer();

  return (
    <div className={styles.embla}>
      {/* Prev Button */}
      <button
        className={`${styles.emblaBtn} ${styles.emblaBtnPrev}`}
        onClick={scrollPrev}
        disabled={prevBtnDisabled}
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Viewport */}
      <div className={styles.emblaViewport} ref={emblaRef}>
        <div className={styles.emblaContainer}>
          {slides.map((slide, slideIdx) => (
            <div className={styles.emblaSlide} key={slideIdx}>
              {slide.items.map((child, childIdx) => (
                <div
                  className={`${styles.emblaSlideItem} ${slide.full ? styles.emblaSlideItemFull : ""}`}
                  key={childIdx}
                >
                  {child}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Next Button */}
      <button
        className={`${styles.emblaBtn} ${styles.emblaBtnNext}`}
        onClick={scrollNext}
        disabled={nextBtnDisabled}
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot Indicators */}
      {scrollSnaps.length > 1 && (
        <div className={styles.emblaDots}>
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              className={`${styles.emblaDot} ${
                index === selectedIndex ? styles.emblaDotActive : ""
              }`}
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousal;
