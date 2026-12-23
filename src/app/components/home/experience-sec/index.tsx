import React from "react";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

const ExperienceSec = () => {
  const educationList = [
    {
      year: "2023 - 2027",
      institution: "Amrita Vishwa Vidyapeetham, Coimbatore",
      score: "CGPA: 8.58",
      program: "B-Tech in Computer Science and Engineering",
      details: "",
    },
    {
      year: "2022 - 2023",
      institution: "Adithya International School, Coimbatore",
      score: "Percentage: 90.0%",
      program: "CBSE - Class 12",
      details:
        "Stream/Subject: Mathematics, Physics, Chemistry, Computer Science, English",
    },
    {
      year: "2020 - 2021",
      institution: "Little Angels English Higher Secondary School, Karur",
      score: "Percentage: 91.6%",
      program: "ICSE - Class 10",
      details: "",
    },
  ];

  return (
    <section id="education">
      <div className="py-12 md:py-20">
        <div className="container">
          <ScrollReveal variant="blur-in">
            <div className="flex items-center justify-between gap-2 border-b border-black pb-5 mb-9 md:mb-14">
              <h2>Education</h2>
              <p className="text-xl text-accent">( 02 )</p>
            </div>
          </ScrollReveal>

          <div className="space-y-8 md:space-y-12">
            {educationList.map((edu, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-[240px_1fr_1fr] lg:grid-cols-[270px_1.15fr_1fr] gap-4 md:gap-6 xl:gap-10 items-start relative"
              >
                <ScrollReveal variant="slide-left" delay={index * 110}>
                  <h3 className="text-3xl lg:text-4xl font-bold text-black whitespace-nowrap">
                    {edu.year}
                  </h3>
                </ScrollReveal>

                <div className="relative">
                  {index < educationList.length - 1 && (
                    <div className="hidden md:block absolute left-0 top-4 w-px h-[calc(100%+3.5rem)] bg-mistGray"></div>
                  )}

                  <div className="no-print hidden md:block absolute left-0 top-2 transform -translate-x-1/2">
                    <div
                      className={`w-3.5 h-3.5 rounded-full border bg-cream flex items-center justify-center ${
                        index === 0 ? "border-primary" : "border-black"
                      }`}
                    >
                      {index === 0 && (
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      )}
                    </div>
                  </div>

                  <ScrollReveal variant="rise" delay={index * 110 + 90}>
                    <div className="md:pl-7 flex flex-col gap-1.5">
                      <span className="text-xl xl:text-2xl text-black font-semibold leading-snug">
                        {edu.institution}
                      </span>
                      <p className="text-base xl:text-lg font-bold text-[#2A8C8C]">
                        {edu.score}
                      </p>
                    </div>
                  </ScrollReveal>
                </div>

                <ScrollReveal variant="slide-right" delay={index * 110 + 160}>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-xl xl:text-2xl font-medium text-black leading-snug">
                      {edu.program}
                    </p>
                    {edu.details && (
                      <p className="leading-relaxed text-base xl:text-lg text-[#2B3748]">
                        {edu.details}
                      </p>
                    )}
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSec;