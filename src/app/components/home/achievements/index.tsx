"use client";
import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

type AchievementImage = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  bg?: string;
};

type AchievementItem = {
  title: string;
  subtitle: string;
  overview: { before: string; bold: string; after: string };
  learnings: string[];
  images: AchievementImage[];
};

const achievements: AchievementItem[] = [
  {
    title: "HackfiniX 2026 - Hackathon",
    subtitle: "Top 8 Finalist",
    overview: {
      before: "Selected among the ",
      bold: "Top 8 teams",
      after:
        " at HackfiniX 2026, a national-level hackathon under the Sustainability & Green Technologies theme. Collaborated with a team to develop a technology-driven solution addressing industrial energy waste.",
    },
    learnings: [
      "Collaborative problem-solving and rapid prototyping.",
      "Translating real-world challenges into technical solutions.",
      "Working under tight deadlines and presenting ideas effectively.",
      "Adapting to new challenges and making decisions under pressure.",
    ],
    images: [
      {
        src: "/images/achievements/hackfinix-banner.jpg",
        alt: "HackfiniX 2026 national-level hackathon stage",
        fit: "cover",
      },
      {
        src: "/images/achievements/hackfinix-2.jpg",
        alt: "Team Hackers badges and workspace at HackfiniX 2026",
        fit: "cover",
      },
      {
        src: "/images/achievements/hackfinix-3.jpg",
        alt: "Presenting our solution to judges at HackfiniX 2026",
        fit: "cover",
      },
      {
        src: "/images/achievements/hackfinix-4.jpg",
        alt: "HackfiniX 2026 certificate of participation",
        fit: "contain",
        bg: "#FFFFFF",
      },
    ],
  },
  {
    title: "Anokha 2026 – Annual Technical & Cultural Fest",
    subtitle: "Student Coordinator",
    overview: {
      before: "Served as a ",
      bold: "Student Coordinator",
      after:
        " for Anokha, the annual technical and cultural festival at Amrita Vishwa Vidyapeetham. Contributed to event coordination and collaborated with fellow student volunteers to support festival activities.",
    },
    learnings: [
      "Event planning and coordination.",
      "Team management and collaboration.",
      "Communication and organizational skills.",
      "Handling responsibilities in a dynamic environment.",
    ],
    images: [
      {
        src: "/images/achievements/anokha-1.jpg",
        alt: "Anokha 2026 coordination team photo",
        fit: "cover",
      },
      {
        src: "/images/achievements/anokha-2.jpg",
        alt: "Anokha 2026 Certificate of Recognition",
        fit: "contain",
        bg: "#FFFFFF",
      },
    ],
  },
];

const CardDeck = ({
  images,
  onPreview,
}: {
  images: AchievementImage[];
  onPreview: (img: AchievementImage) => void;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);
  const movedRef = useRef(false);

  const count = images.length;

  const nextCard = () => setActiveIndex((prev) => (prev + 1) % count);
  const prevCard = () => setActiveIndex((prev) => (prev - 1 + count) % count);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startXRef.current = e.clientX;
    movedRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) movedRef.current = true;
    setDragX(dx);
  };

  const handlePointerEnd = () => {
    if (startXRef.current === null) return;
    if (dragX < -65) {
      nextCard();
    } else if (dragX > 65) {
      prevCard();
    } else if (!movedRef.current) {
      onPreview(images[activeIndex]);
    }
    startXRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  return (
    <div className="flex flex-col items-center gap-6 select-none">
      {/* Stacked Deck */}
      <div className="relative w-[310px] sm:w-[400px] md:w-[460px] xl:w-[510px] h-[240px] sm:h-[295px] md:h-[330px] xl:h-[360px] flex items-center justify-center">
        {images.map((img, i) => {
          const offset = (i - activeIndex + count) % count;
          const isFront = offset === 0;
          const maxVisible = Math.min(offset, 3);

          // Fan cards behind the front card like a physical deck
          const rotateDeg = isFront
            ? dragX * 0.06
            : maxVisible === 1
            ? 4
            : maxVisible === 2
            ? -3.5
            : 6;
          const translateX = isFront
            ? dragX
            : maxVisible === 1
            ? 14
            : maxVisible === 2
            ? -12
            : 22;
          const translateY = isFront ? Math.abs(dragX) * -0.04 : maxVisible * 10;
          const scale = isFront ? 1 : 1 - maxVisible * 0.045;
          const opacity = offset > 3 ? 0 : 1 - maxVisible * 0.08;
          const zIndex = count - offset;

          return (
            <div
              key={img.src}
              onPointerDown={isFront ? handlePointerDown : undefined}
              onPointerMove={isFront ? handlePointerMove : undefined}
              onPointerUp={isFront ? handlePointerEnd : undefined}
              onPointerCancel={isFront ? handlePointerEnd : undefined}
              style={{
                transform: `translate(${translateX}px, ${translateY}px) rotate(${rotateDeg}deg) scale(${scale})`,
                zIndex,
                opacity,
                transition:
                  isFront && isDragging
                    ? "none"
                    : "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease",
                touchAction: isFront ? "pan-y" : "auto",
              }}
              className={`absolute inset-0 rounded-2xl border border-mistGray bg-white p-2 shadow-lg ${
                isFront
                  ? "cursor-grab active:cursor-grabbing shadow-xl"
                  : "pointer-events-none"
              }`}
            >
              <div
                className="w-full h-full rounded-xl overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: img.bg || "#0F2A43" }}
              >
                <Image
                  src={getImgPath(img.src)}
                  alt={img.alt}
                  width={520}
                  height={370}
                  draggable={false}
                  className={`w-full h-full pointer-events-none ${
                    img.fit === "contain"
                      ? "object-contain p-1"
                      : "object-cover"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Swipe hint + controls */}
      <div className="no-print flex flex-col items-center gap-2 pt-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={prevCard}
            aria-label="Previous image"
            className="w-8 h-8 rounded-full border border-mistGray text-primary flex items-center justify-center hover:border-primary hover:bg-softGray transition-colors cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <span className="text-xs sm:text-sm font-medium text-[#2B3748] min-w-[44px] text-center">
            {activeIndex + 1} / {count}
          </span>

          <button
            type="button"
            onClick={nextCard}
            aria-label="Next image"
            className="w-8 h-8 rounded-full border border-mistGray text-primary flex items-center justify-center hover:border-primary hover:bg-softGray transition-colors cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
        <p className="text-xs text-[#2B3748]/85">
          Swipe or drag card · Click to preview
        </p>
      </div>
    </div>
  );
};

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState<AchievementImage | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="achievements">
      <div className="bg-softGray">
        <div className="container">
          <div className="py-14 md:py-20">
            <ScrollReveal variant="blur-in">
              <div className="flex items-center justify-between gap-2 border-b border-black pb-5 mb-10 md:mb-14">
                <h2>Achievements &amp; Highlights</h2>
                <p className="text-xl text-accent shrink-0">( 06 )</p>
              </div>
            </ScrollReveal>

            <div className="flex flex-col gap-14 md:gap-20">
              {achievements.map((item, idx) => (
                <div
                  key={item.title}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center ${
                    idx < achievements.length - 1
                      ? "pb-14 md:pb-20 border-b border-mistGray"
                      : ""
                  }`}
                >
                  {/* Left: Description & key learnings */}
                  <ScrollReveal variant="slide-left" delay={80} className="lg:col-span-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-2xl xl:text-[34px] font-bold text-black leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-base md:text-lg font-semibold text-accent">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1">
                      <p className="text-sm md:text-[15px] font-bold uppercase tracking-wider text-primary">
                        Event overview
                      </p>
                      <p className="text-base md:text-[17px] text-[#2B3748] leading-relaxed">
                        {item.overview.before}
                        <strong className="font-semibold text-black">
                          {item.overview.bold}
                        </strong>
                        {item.overview.after}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <p className="text-sm md:text-[15px] font-bold uppercase tracking-wider text-primary">
                        Key takeaways
                      </p>
                      <ul className="flex flex-col gap-2">
                        {item.learnings.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-base md:text-[17px] text-[#2B3748] leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  </ScrollReveal>

                  {/* Right: Swipeable stacked deck of cards */}
                  <ScrollReveal
                    variant="slide-right"
                    delay={180}
                    className="lg:col-span-7 flex justify-center lg:justify-end lg:pr-6"
                  >
                    <CardDeck
                      images={item.images}
                      onPreview={(img) => setSelectedImage(img)}
                    />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
              className="self-end w-9 h-9 rounded-full bg-cream text-primary font-bold flex items-center justify-center hover:bg-softGray transition-colors cursor-pointer"
            >
              ✕
            </button>
            <div className="rounded-2xl overflow-hidden border border-mistGray bg-white shadow-2xl max-h-[80vh]">
              <Image
                src={getImgPath(selectedImage.src)}
                alt={selectedImage.alt}
                width={1200}
                height={900}
                className="max-h-[80vh] w-auto h-auto object-contain"
              />
            </div>
            <p className="text-cream text-sm text-center">
              {selectedImage.alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;
