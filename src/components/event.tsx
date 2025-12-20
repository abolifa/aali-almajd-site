import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Event = () => {
  const { t } = useTranslation();

  const photos = [
    "/event/bengazi/1.jpeg",
    "/event/bengazi/4.jpeg",
    "/event/bengazi/5.jpeg",
    "/event/bengazi/6.jpeg",
    "/event/bengazi/7.jpeg",
    "/event/bengazi/8.jpeg",
  ];

  return (
    <section className="relative w-full py-24 bg-linear-to-b from-background via-muted/10 to-background overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,75,0,0.12),transparent_65%)] pointer-events-none" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-[#FF4B00]/10 text-[#FF4B00]">
            {t("event.benghazi.badge")}
          </span>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            {t("event.benghazi.title")}
          </h2>

          <p className="text-muted-foreground text-justify leading-relaxed max-w-xl">
            {t("event.benghazi.desc")}
          </p>

          <a
            href="/news/benghazi-oil-gas-expo-2025"
            className="inline-block mt-4 px-8 py-3 rounded-full bg-[#FF4B00] text-white font-semibold shadow-lg hover:bg-[#e54400] transition"
          >
            {t("event.benghazi.cta")}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-border"
        >
          <div className="grid grid-cols-2 md:grid-cols-2 gap-1">
            {photos.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Benghazi Event ${index + 1}`}
                className="w-full h-32 object-cover"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Event;
