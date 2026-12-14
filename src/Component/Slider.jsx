
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

// Banner and product information
const slides = [
  {
    id: 1,
    product_id: 7011,
    desktop:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/turbo%20pro.jpg.jpeg",
    mobile:
      "https://pub-8fb728ccc32b4c72a6f05fff3cf3d811.r2.dev/turbo%20pro%20mobile.jpg.jpeg",
  },
  {
    id: 2,
    product_id: 7012,
    desktop:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/MPC%20Key%2037%20G2/MPC%20One%20Gen.jpeg",
    mobile:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/MPC%20Key%2037%20G2/Mobile%20MPC%20one%20G2.jpg.jpeg",
  },
  {
    id: 3,
    product_id: 7013,
    desktop:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/MPC%20Key%2037%20G2/WhatsApp%20Image%202026-07-02%20at%206.02.19%20PM.jpeg",
    mobile:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/Mobile%20MPC%20key%2037%20g2.jpg.jpeg",
  },
  {
    id: 4,
    product_id: 7014,
    desktop:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/numark%20party%20mix%20iii.jpg%20(1).jpeg",
    mobile:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/mobile%20party%20mix%20III.jpg.jpeg",
  },
  {
    id: 5,
    product_id: 7015,
    desktop:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/mixtrack%20go.jpg.jpeg",
    mobile:
      "https://pub-d5d786d675024a039884449faea17b9e.r2.dev/mobile%20mixtrack%20go.jpg.jpeg",
  },
];

const announcement =
  "Welcome to the Newly Launched Onstage Website | " +
  "Prices May Vary Slightly During Our Initial Launch Period | " +
  "After Placing Your Order, Feel Free to Call or Message Us for Quick Confirmation & Assistance | " +
  "Your Support Helps Us Serve You Better | " +
  "Thank You for Being a Valued Part of the Onstage Family |";

export default function Slider() {
  const navigate = useNavigate();

  const [selectedIndex, setSelectedIndex] = useState(0);

  // Autoplay setup
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    []
  );

  // Embla slider setup
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: false,
      skipSnaps: false,
    },
    [autoplay]
  );

  // Update active dot
  const onSelect = useCallback(() => {
    if (!emblaApi) return;

    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Navigate to product details
  const handleBannerClick = useCallback(
    (productId) => {
      navigate(`/productDetails/${productId}`);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
    [navigate]
  );

  return (
    <div className="onstage-slider-wrapper">

      {/* Announcement marquee */}
      <div className="slider-marquee">
        <div className="slider-marquee-track">
          <span>{announcement}</span>
          <span aria-hidden="true">{announcement}</span>
        </div>
      </div>

      {/* Main slider */}
      <div className="onstage-slider">

        <div className="embla" ref={emblaRef}>
          <div className="embla__container">

            {slides.map((slide, index) => {
              const isFirst = index === 0;

              return (
                <div className="embla__slide" key={slide.id}>

                  <button
                    type="button"
                    className="slider-banner-link"
                    aria-label={`View product ${slide.product_id}`}
                    onClick={() =>
                      handleBannerClick(slide.product_id)
                    }
                  >
                    <picture>
                      <source
                        media="(max-width: 767px)"
                        srcSet={slide.mobile}
                      />

                      <img
                        src={slide.desktop}
                        alt={`OnStage product banner ${index + 1}`}
                        loading={isFirst ? "eager" : "lazy"}
                        fetchPriority={isFirst ? "high" : "auto"}
                        decoding="async"
                        draggable={false}
                      />
                    </picture>
                  </button>

                </div>
              );
            })}

          </div>
        </div>

        {/* Previous arrow */}
        <button
          type="button"
          className="onstage-arrow-btn left"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous banner"
        >
          &#10094;
        </button>

        {/* Next arrow */}
        <button
          type="button"
          className="onstage-arrow-btn right"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next banner"
        >
          &#10095;
        </button>

        {/* Pagination dots */}
        <div className="onstage-slider-dots">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.id}
              className={`onstage-dot ${
                selectedIndex === index ? "active" : ""
              }`}
              aria-label={`Go to banner ${index + 1}`}
              aria-current={
                selectedIndex === index ? "true" : undefined
              }
              onClick={() => emblaApi?.scrollTo(index)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
