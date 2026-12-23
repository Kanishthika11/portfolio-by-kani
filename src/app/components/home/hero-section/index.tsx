import { getImgPath } from "@/utils/image";
import Image from "next/image";

const index = () => {
  return (
    <section
      id="hero"
      className="relative hero-section overflow-hidden pt-7 pb-10 md:pt-10 md:pb-14 lg:pt-12 lg:pb-16"
    >
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center justify-between">
          <div className="flex flex-col gap-5 md:gap-7 flex-1 min-w-0">
            <h1 className="hero-anim-title text-4xl sm:text-5xl lg:text-[58px] xl:text-[72px] font-bold tracking-tight leading-[1.08] text-black sm:whitespace-nowrap">
              Hi, I&apos;m{" "}
              <span className="text-accent">Kanishthika</span>
            </h1>

            <div className="flex flex-col gap-3.5 max-w-2xl">
              <p className="hero-anim-tagline text-xl md:text-2xl lg:text-[26px] font-bold text-black leading-snug">
                Building with Code. Exploring with AI. Driven by Data.
              </p>
              <p className="hero-anim-body text-[#2B3748] text-base md:text-lg font-normal leading-relaxed">
                I&apos;m fascinated by the world of software engineering,
                artificial intelligence, and data science. I love building
                applications, exploring machine learning, and finding creative
                ways to solve real-world problems through technology.
              </p>
            </div>

            <div className="hero-anim-cta flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#work"
                className="inline-flex items-center gap-2 shimmer bg-primary text-cream text-sm md:text-base font-medium px-7 py-3.5 rounded-full hover:bg-black transition-colors"
              >
                View my work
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
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center border border-primary/25 text-primary text-sm md:text-base font-medium px-7 py-3.5 rounded-full hover:border-primary hover:bg-softGray transition-colors"
              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="hero-anim-image w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[390px] xl:max-w-[430px] shrink-0">
            <div className="overflow-hidden rounded-2xl border border-mistGray/80 shadow-md">
              <Image
                src={getImgPath("/images/home/banner/Kani_img.jpeg")}
                alt="Kanishthika portrait"
                width={430}
                height={540}
                className="w-full aspect-[4/5] object-cover object-[50%_55%]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default index;
