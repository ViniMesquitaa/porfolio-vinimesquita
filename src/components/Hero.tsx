import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";

const easeOut = [0.16, 1, 0.3, 1] as const;

interface Props {
  playing?: boolean;
}

export default function Hero({ playing = false }: Props) {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (playing && videoRef.current) {
      videoRef.current.playbackRate = 1;
      videoRef.current.play().catch(() => {});
    }
  }, [playing]);

  const item = (delay: number) => ({
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.1, delay, ease: easeOut },
    },
  });

  return (
    <section
      ref={ref}
      id="hero"
      className="relative overflow-hidden"
      style={{ height: "100svh" }}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src="/metade-1.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover [object-position:80%_50%] md:[object-position:50%_50%]"
        style={{
          filter: 'contrast(1.12) saturate(1.08)',
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
          willChange: 'transform',
        }}
      />

      {/* Vignette radial — escurece bordas sem apagar o centro */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 110% 90% at 58% 38%, transparent 25%, rgba(5,5,8,0.52) 65%, rgba(5,5,8,0.80) 100%)",
          zIndex: 1,
        }}
      />
      {/* Gradiente base → texto legível */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{
          height: "65%",
          background:
            "linear-gradient(to top, rgba(5,5,8,0.92) 0%, rgba(5,5,8,0.5) 45%, transparent 100%)",
          zIndex: 1,
        }}
      />

      {/* Conteúdo — posicionado no terço inferior mas bem acima da borda */}
      <div
        className="absolute inset-x-0 px-5 md:px-8"
        style={{ zIndex: 2, bottom: "clamp(5rem, 18vh, 12rem)" }}
      >
        <div className="max-w-[1500px] mx-auto w-full">
          {/* Role label */}
          <motion.p
            variants={item(0.1)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-5 text-[0.6rem] tracking-[0.3em] uppercase font-medium"
            style={{ color: "rgba(228,238,246,0.34)" }}
          >
            {t("hero.label")}
          </motion.p>

          {/* Heading — extralight, mix de opacidade nas duas linhas */}
          <motion.h1
            variants={item(0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="font-extralight leading-[1.02] tracking-[-0.04em] mb-8"
            style={{
              fontSize: "clamp(2.6rem, 6.8vw, 6.8rem)",
              color: "#e4eef6",
            }}
          >
            {t("hero.h1")}
            <br />
            <span style={{ color: "rgba(228,238,246,0.48)" }}>
              {t("hero.h2")}
            </span>
          </motion.h1>

          {/* Desc + CTAs */}
          <motion.div
            variants={item(0.36)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col sm:flex-row sm:items-end gap-7 sm:gap-16"
          >
            <p
              className="text-[0.8rem] font-light leading-relaxed"
              style={{ color: "rgba(228,238,246,0.38)", maxWidth: "320px" }}
            >
              {t("hero.desc")}
            </p>

            <div className="flex items-center gap-7 flex-shrink-0">
              <a
                href="#work"
                className="text-[0.74rem] font-semibold tracking-[0.07em] uppercase border-b pb-px transition-all duration-200"
                style={{
                  color: "#e4eef6",
                  borderColor: "rgba(228,238,246,0.28)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--accent)";
                  el.style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(228,238,246,0.28)";
                  el.style.color = "#e4eef6";
                }}
              >
                {t("hero.cta1")}
              </a>

              <span
                style={{ color: "rgba(228,238,246,0.14)", fontSize: "0.5rem" }}
              >
                ·
              </span>

              <a
                href="#contact"
                className="text-[0.74rem] font-light tracking-[0.04em] transition-opacity duration-200 hover:opacity-60"
                style={{ color: "rgba(228,238,246,0.36)" }}
              >
                {t("hero.cta2")}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ano — canto inferior direito */}
      <motion.div
        variants={item(0.5)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="absolute pointer-events-none"
        style={{
          zIndex: 2,
          right: "1.25rem",
          bottom: "clamp(1.6rem, 4vh, 3rem)",
        }}
      >
        <span
          className="text-[0.5rem] tracking-[0.24em] uppercase tabular-nums"
          style={{ color: "rgba(228,238,246,0.16)" }}
        >
          © 2025
        </span>
      </motion.div>
    </section>
  );
}
