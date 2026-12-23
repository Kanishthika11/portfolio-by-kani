"use client";
import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { useState } from "react";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

const certificates = [
  {
    title: "Foundations in Programming & Data Science",
    issuer: "IIT Madras – Centre for Outreach and Digital Education (CODE)",
    date: "December 2024",
    description:
      "Completed foundational coursework in programming and data science, covering computational thinking, programming fundamentals, statistics, and the role of data in understanding and solving real-world problems.",
    image: "/images/certificates/iitm-foundation.jpg",
    link: "https://drive.google.com/file/d/1arjqPqzeD9-m7y5kRNhJrkNPDzOXRs3u/view?usp=sharing",
  },
  {
    title: "Artificial Intelligence",
    issuer: "Infosys Springboard",
    date: "June 2025",
    description:
      "Completed foundational coursework in Artificial Intelligence, exploring core AI concepts, different machine learning models, and Large Language Models (LLMs), along with their applications in solving real-world problems.",
    image: "/images/certificates/infosys-ai.png",
    link: "https://drive.google.com/file/d/1ySKJ4csjBZotGjBA-PF3xyEXancbipjm/view?usp=sharing",
  },
];

const Certifications = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? certificates.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === certificates.length - 1 ? 0 : prev + 1
    );
  };

  const current = certificates[activeIndex];

  return (
    <section id="certifications" className="border-t border-mistGray/60">
      <div className="container">
        <div className="py-14 md:py-20">
          <ScrollReveal variant="clip-up">
            <div className="flex items-center justify-between gap-2 border-b border-black pb-5 mb-10 md:mb-14">
              <h2>Certifications</h2>
              <p className="text-xl text-accent">( 05 )</p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="zoom-soft" delay={120}>
          <div className="max-w-3xl mx-auto">
            <div
              key={activeIndex}
              className="cert-slide-in flex flex-col items-center text-center gap-6 px-2 sm:px-6"
            >
              {/* Centered certificate image */}
              <a
                href={current.link}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 block rounded-xl overflow-hidden border border-mistGray bg-white p-1.5 shadow-sm hover:border-primary/50 hover:shadow-md transition-all"
                title={`Open ${current.title}`}
              >
                <Image
                  src={getImgPath(current.image)}
                  alt={current.title}
                  width={320}
                  height={230}
                  className="w-60 sm:w-72 md:w-80 aspect-[4/3] object-contain"
                />
              </a>

              {/* Title, issuer, date centered below image */}
              <div className="flex flex-col items-center gap-1.5">
                <h5 className="text-xl sm:text-2xl font-bold text-black leading-snug">
                  {current.title}
                </h5>
                <p className="text-base sm:text-lg font-medium text-accent">
                  {current.issuer}
                </p>
                <p className="text-sm sm:text-base text-[#2B3748]">
                  {current.date}
                </p>
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#2B3748] leading-relaxed text-center max-w-2xl">
                &ldquo;{current.description}&rdquo;
              </p>

              {/* Plain hover link (no button box) */}
              <a
                href={current.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold text-primary hover:text-accent hover:underline underline-offset-4 transition-colors duration-200 inline-flex items-center gap-1.5"
              >
                View Certificate
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17L17 7M17 7H8M17 7v9"
                  />
                </svg>
              </a>
            </div>

            {/* Picto-style slider controls (prev arrow + elongated pill dots + next arrow) */}
            <div className="no-print flex items-center justify-center gap-5 mt-8">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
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

              <div className="flex items-center gap-2.5">
                {certificates.map((cert, index) => (
                  <button
                    key={cert.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View certificate ${index + 1}: ${cert.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      index === activeIndex
                        ? "w-8 bg-primary"
                        : "w-2 bg-gray hover:bg-accent/60"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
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
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
