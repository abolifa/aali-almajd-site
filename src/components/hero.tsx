import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { useTranslation } from "react-i18next";

const mediaSequence = [
  { type: "image", src: "/images/1.webp", duration: 10 },
  { type: "video", src: "/videos/1.mp4", duration: 10 },
  { type: "video", src: "/videos/2.mp4", duration: 10 },
];

const perks = [
  { title: "hero.perks.quality" },
  { title: "hero.perks.reliability" },
  { title: "hero.perks.innovation" },
  { title: "hero.perks.partnership" },
];

const Hero = () => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  // Detect TV browsers
  const isTV = useMemo(() => {
    if (typeof navigator === "undefined") return false;
    return /webos|tizen|smarttv|samsung|lg/i.test(navigator.userAgent);
  }, []);

  // Sequence timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % mediaSequence.length);
    }, mediaSequence[index].duration * 1000);

    return () => clearTimeout(timer);
  }, [index]);

  const current = mediaSequence[index];

  // Fade-only for all TVs (safe)
  const fadeOnly = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: isTV ? 0 : 1.2 },
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {current.type === "image" ? (
          <motion.div
            key={current.src}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${current.src})` }}
            {...fadeOnly}
          />
        ) : (
          <motion.video
            key={current.src}
            className="absolute inset-0 w-full h-full object-cover"
            src={current.src}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            disablePictureInPicture
            {...fadeOnly}
          />
        )}
      </AnimatePresence>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/70 to-black/40" />

      <div className="relative z-10 w-full">
        <div className="container mx-auto px-6 text-center">
          <img
            src="/images/logo-white.png"
            alt="Logo"
            className="mx-auto w-48 md:w-56 h-auto object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.3)] mb-6"
            loading="lazy"
          />

          <div className="flex flex-col md:flex-row justify-center items-center gap-2 mt-6">
            {perks.map((p, idx) => (
              <div key={p.title} className="flex items-center gap-2">
                <span className="text-white text-lg font-medium">
                  {t(p.title)}
                </span>

                {idx < perks.length - 1 && (
                  <span className="bg-orange-500 h-1.5 w-1.5 rounded-full hidden md:block"></span>
                )}
              </div>
            ))}
          </div>

          <a
            href="#about"
            className="inline-block mt-10 px-10 py-4 rounded-full font-semibold text-white shadow-lg bg-[#FF4B00] hover:bg-[#e54400] transition"
          >
            {t("buttons.explore_now")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
