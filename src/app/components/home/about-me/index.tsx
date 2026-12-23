import { getImgPath } from "@/utils/image";
import Image from "next/image";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

const AboutMe = () => {
  return (
    <section id="about">
      <div className="relative bg-softGray py-10 md:py-16">
        <div className="relative z-10">
          <div className="container">
            <ScrollReveal variant="clip-up">
              <div className="flex items-center justify-between gap-2 border-b border-black pb-5">
                <h2>About Me</h2>
                <p className="text-xl text-accent">( 01 )</p>
              </div>
            </ScrollReveal>

            <div className="pt-8 xl:pt-10 flex flex-col lg:flex-row gap-8 xl:gap-12 items-center justify-between">
              <ScrollReveal
                variant="zoom-soft"
                delay={100}
                className="w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[460px] xl:max-w-[500px] shrink-0"
              >
                <div className="overflow-hidden rounded-2xl border border-mistGray/80 shadow-md">
                  <Image
                    src={getImgPath("/images/home/about-me/about-desk.jpg")}
                    alt="Kanishthika workspace - laptop with code, city night view, ghungroo, books, sketch, chess board, and veena"
                    width={500}
                    height={500}
                    className="w-full aspect-square object-cover"
                  />
                </div>
              </ScrollReveal>

              <div className="w-full lg:max-w-2xl flex-1">
                <div className="flex flex-col gap-4">
                  <ScrollReveal variant="slide-right" delay={120}>
                    <p className="text-base md:text-[17px] xl:text-[18px] leading-relaxed text-[#2B3748]">
                      I&apos;m passionate about exploring technology, building
                      meaningful applications, and turning ideas into practical
                      solutions. I enjoy experimenting with emerging technologies,
                      exploring AI-driven innovations, working with data, and
                      developing applications that solve real-world challenges.
                    </p>
                  </ScrollReveal>
                  <ScrollReveal variant="slide-right" delay={210}>
                    <p className="text-base md:text-[17px] xl:text-[18px] leading-relaxed text-[#2B3748]">
                      I value collaboration and teamwork, enjoy exchanging ideas,
                      and believe that great solutions come from learning and
                      building together. I&apos;m always eager to take on new
                      challenges, explore different perspectives, and grow through
                      hands-on experiences.
                    </p>
                  </ScrollReveal>
                  <ScrollReveal variant="slide-right" delay={300}>
                    <p className="text-base md:text-[17px] xl:text-[18px] leading-relaxed text-[#2B3748]">
                      Beyond technology, I&apos;m a classical dancer, conferred
                      with the title of{" "}
                      <strong className="font-semibold text-black">
                        &ldquo;Bharathasree&rdquo;
                      </strong>
                      . I have a deep love for art and creativity, enjoy pencil
                      sketching and playing chess, and have also learned to play
                      the Veena.
                    </p>
                  </ScrollReveal>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 py-7 xl:py-9 gap-5 border-b border-mistGray">
                  {[
                    {
                      count: "01",
                      title: "Build",
                      label: "Full-stack applications & software solutions",
                    },
                    {
                      count: "02",
                      title: "Explore",
                      label: "AI, ML & emerging technologies",
                    },
                    {
                      count: "03",
                      title: "Collaborate",
                      label: "Teamwork & shared innovation",
                    },
                  ].map((item, i) => (
                    <ScrollReveal key={i} variant="rise" delay={160 + i * 110}>
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-3xl xl:text-4xl font-medium text-black mb-2">
                          {item.count}
                        </h3>
                        <p className="text-base md:text-lg font-semibold text-black">
                          {item.title}
                        </p>
                        <p className="text-sm md:text-[15px] text-[#2B3748] leading-snug">
                          {item.label}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>

                <ScrollReveal variant="rise" delay={260}>
                  <div className="pt-6 xl:pt-8 flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex items-center gap-3.5">
                      <Image
                        src={getImgPath("/images/icon/lang-icon.svg")}
                        alt="lang-icon"
                        width={30}
                        height={30}
                      />
                      <p className="text-base xl:text-xl text-black">Language</p>
                    </div>
                    <div className="flex flex-wrap justify-center items-center gap-2.5">
                      {["English", "Tamil"].map((lang) => (
                        <p
                          key={lang}
                          className="bg-cream py-2 md:py-3.5 px-4 md:px-5 w-fit rounded-full text-base xl:text-xl"
                        >
                          {lang}
                        </p>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
