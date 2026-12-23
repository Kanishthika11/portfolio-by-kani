"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import { useEffect, useState } from "react";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

const LatestWork = () => {
  const [workData, setWorkData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/work-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setWorkData(data?.workData);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section id="work">
      <div className="bg-softGray">
        <div className="container">
          <div className="py-14 md:py-20">
            <ScrollReveal variant="blur-in">
              <div className="flex items-center justify-between gap-2 border-b border-black pb-5 mb-9 md:mb-12">
                <h2>Projects</h2>
                <p className="text-xl text-accent">( 04 )</p>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7">
              {workData?.map((value: any, index: any) => {
                const demoUrl = value?.demoLink || value?.link || "#!";
                const githubUrl = value?.githubLink || value?.link || "#!";
                const isDemoExternal = demoUrl.startsWith("http");
                const isGithubExternal = githubUrl.startsWith("http");
                return (
                  <ScrollReveal
                    key={index}
                    variant="flip-up"
                    delay={(index % 3) * 110}
                    className="flex"
                  >
                  <div
                    className="group w-full bg-cream border border-mistGray rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-primary/30 transition-all flex flex-col"
                  >
                    <div
                      className="relative aspect-[16/9] w-full overflow-hidden"
                      style={{
                        background: value?.imageBg || "rgba(240, 240, 240, 0.5)",
                      }}
                    >
                      <Image
                        src={getImgPath(value?.image)}
                        alt={value?.title || "project"}
                        width={560}
                        height={315}
                        className={`w-full h-full ${
                          value?.imageFit === "contain"
                            ? "object-contain"
                            : value?.imageFit === "contain-top"
                            ? "object-contain object-top"
                            : value?.imageFit === "cover-top"
                            ? "object-cover object-top"
                            : "object-cover"
                        } group-hover:scale-[1.02] transition-transform duration-300`}
                      />
                      <a
                        href={demoUrl}
                        target={isDemoExternal ? "_blank" : undefined}
                        rel={isDemoExternal ? "noopener noreferrer" : undefined}
                        aria-label={`Open ${value?.title} live demo`}
                        title="Live Demo"
                        className="absolute inset-0 backdrop-blur-[1.5px] bg-primary/8 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex justify-center items-center"
                      >
                        <span className="flex justify-center items-center p-4">
                          <svg
                            width="52"
                            height="52"
                            viewBox="0 0 65 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="shadow-md rounded-full"
                          >
                            <rect
                              x="0.333374"
                              width="64"
                              height="64"
                              rx="32"
                              fill="#021541"
                            />
                            <path
                              d="M25.6667 25.3333H39M39 25.3333V38.6666M39 25.3333L25.6667 38.6666"
                              stroke="#FAF3E6"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </a>
                    </div>
                    <div className="p-5 flex flex-col gap-2.5 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <a
                          href={githubUrl}
                          target={isGithubExternal ? "_blank" : undefined}
                          rel={isGithubExternal ? "noopener noreferrer" : undefined}
                          className="hover:text-accent transition-colors"
                        >
                          <h5 className="text-lg xl:text-xl font-bold text-black group-hover:text-primary transition-colors">
                            {value?.title}
                          </h5>
                        </a>
                        <a
                          href={githubUrl}
                          target={isGithubExternal ? "_blank" : undefined}
                          rel={isGithubExternal ? "noopener noreferrer" : undefined}
                          aria-label={`View ${value?.title} on GitHub`}
                          title="GitHub Repository"
                          className="shrink-0 hover:translate-x-0.5 transition-transform"
                        >
                          <Image
                            src={getImgPath("/images/icon/right-arrow-icon.svg")}
                            alt="right-arrow-icon"
                            width={24}
                            height={24}
                          />
                        </a>
                      </div>
                      <p className="text-sm text-secondary leading-relaxed">
                        {value?.description || `Client: ${value?.client}`}
                      </p>
                    </div>
                  </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;
