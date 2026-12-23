"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import { useEffect, useState } from "react";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

const ContactBar = () => {
  const [contactBarData, setContactBarData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setContactBarData(data?.contactBar);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section>
      <div className="border-t border-softGray">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 md:py-7">
            {/* Contact Items */}
            <ScrollReveal variant="slide-left" delay={80}>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-8 lg:gap-11">
                {contactBarData?.contactItems?.map(
                  (value: any, index: number) => {
                    const isExternal = value?.link?.startsWith("http");
                    return (
                      <a
                        key={index}
                        href={value?.link || "#!"}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-2 lg:gap-3.5 text-sm md:text-base group"
                      >
                        <Image
                          src={getImgPath(value?.icon)}
                          alt={value?.type}
                          width={24}
                          height={24}
                          className="min-w-[24px] min-h-[24px]"
                        />

                        <h6 className="text-sm md:text-base xl:text-xl group-hover:text-accent transition-colors">
                          {value?.label}
                        </h6>
                      </a>
                    );
                  }
                )}
              </div>
            </ScrollReveal>

            {/* Social Items */}
            <ScrollReveal variant="zoom-soft" delay={180}>
              <div className="flex items-center justify-center md:justify-end gap-3 md:gap-3">
                {contactBarData?.socialItems?.map((value: any, index: number) => {
                  const isExternal = value?.link?.startsWith("http");
                  return (
                    <a
                      key={index}
                      href={value?.link || "#!"}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={value?.platform}
                      title={value?.platform}
                    >
                      <Image
                        src={getImgPath(value?.icon)}
                        alt={value?.platform}
                        width={32}
                        height={32}
                        className="hover:opacity-85 hover:-translate-y-0.5 transition-all"
                      />
                    </a>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBar;
