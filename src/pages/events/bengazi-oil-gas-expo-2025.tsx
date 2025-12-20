import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";

const useInView = (threshold = 0.4) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
};

const EventImage = ({ src, onClick }: { src: string; onClick: () => void }) => (
  <div
    onClick={onClick}
    className="relative w-full aspect-3/4 md:aspect-4/3 rounded-2xl overflow-hidden border border-border shadow-lg cursor-pointer"
  >
    <img
      src={src}
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
    />
  </div>
);

const EventVideo = ({ src, onClick }: { src: string; onClick: () => void }) => {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      onClick={onClick}
      className="relative w-full aspect-3/4 md:aspect-4/3 rounded-2xl overflow-hidden border border-border shadow-2xl bg-black cursor-pointer"
    >
      {inView && (
        <>
          <video
            src={src}
            controls
            playsInline
            preload="metadata"
            autoPlay
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-black/40" />
        </>
      )}
    </div>
  );
};

const BenghaziOilGasExpo2025 = () => {
  const { t } = useTranslation();
  const [lightbox, setLightbox] = useState<{
    items: { type: "image" | "video"; src: string }[];
    index: number;
  } | null>(null);

  const days = [
    {
      key: "day1",
      date: "24/11/2025",
      video: "/event/bengazi/day1/1.mp4",
      images: Array.from(
        { length: 16 },
        (_, i) => `/event/bengazi/day1/${i + 1}.jpeg`
      ),
    },
    {
      key: "day2",
      date: "25/11/2025",
      images: Array.from(
        { length: 16 },
        (_, i) => `/event/bengazi/day2/${i + 1}.jpeg`
      ),
    },
    {
      key: "day3",
      date: "26/11/2025",
      video: "/event/bengazi/day3/1.mp4",
      images: Array.from(
        { length: 20 },
        (_, i) => `/event/bengazi/day3/${i + 1}.jpeg`
      ),
    },
  ];

  const openLightbox = (
    items: { type: "image" | "video"; src: string }[],
    index: number
  ) => setLightbox({ items, index });

  const navigate = (dir: number) => {
    if (!lightbox) return;
    setLightbox({
      ...lightbox,
      index:
        (lightbox.index + dir + lightbox.items.length) % lightbox.items.length,
    });
  };

  return (
    <main className="w-full overflow-hidden">
      <section className="relative w-full h-screen flex items-center justify-center">
        <img
          src="/event/bengazi/7.jpeg"
          alt="Benghazi Oil & Gas Expo 2025"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            {t("event.page.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-6 text-lg text-white/80"
          >
            {t("event.page.subtitle")}
          </motion.p>
        </div>
      </section>

      {days.map((day) => {
        const hasVideo = Boolean(day.video);
        const media = [
          ...day.images.map((src) => ({ type: "image" as const, src })),
          ...(hasVideo ? [{ type: "video" as const, src: day.video! }] : []),
        ];

        const half = Math.ceil(day.images.length / 2);

        return (
          <section
            key={day.key}
            className="relative w-full py-24 bg-linear-to-b from-background via-muted/10 to-background"
          >
            <div className="container mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="max-w-2xl mb-14 flex flex-col items-center justify-center text-center mx-auto"
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF4B00]/10 text-[#FF4B00] font-semibold mb-4">
                  {t(`event.page.${day.key}.label`)} – {day.date}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t(`event.page.${day.key}.title`)}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-center">
                  {t(`event.page.${day.key}.desc`)}
                </p>
              </motion.div>

              {hasVideo ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  <div className="grid grid-cols-2 gap-4">
                    {day.images.slice(0, half).map((img, i) => (
                      <EventImage
                        key={img}
                        src={img}
                        onClick={() => openLightbox(media, i)}
                      />
                    ))}
                  </div>

                  <EventVideo
                    src={day.video!}
                    onClick={() => openLightbox(media, media.length - 1)}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    {day.images.slice(half).map((img, i) => (
                      <EventImage
                        key={img}
                        src={img}
                        onClick={() => openLightbox(media, i + half)}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {day.images.map((img, i) => (
                    <EventImage
                      key={img}
                      src={img}
                      onClick={() => openLightbox(media, i)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-999 bg-black/90 flex items-center justify-center px-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.items[lightbox.index].type === "video" ? (
                <video
                  src={lightbox.items[lightbox.index].src}
                  controls
                  autoPlay
                  className="w-full max-h-[90vh] object-contain rounded-2xl"
                />
              ) : (
                <img
                  src={lightbox.items[lightbox.index].src}
                  className="w-full max-h-[90vh] object-contain rounded-2xl"
                />
              )}

              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl"
                onClick={() => navigate(-1)}
              >
                ‹
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl"
                onClick={() => navigate(1)}
              >
                ›
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default BenghaziOilGasExpo2025;
