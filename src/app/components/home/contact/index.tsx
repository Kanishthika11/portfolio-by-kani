"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import { useEffect, useState } from "react";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

const Contact = () => {
  const [contactData, setContactData] = useState<any>(null);
  const [sending, setSending] = useState(false);
  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    number?: string;
    email?: string;
    message?: string;
  }>({});
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    message: "",
  });

  const validateForm = () => {
    const errors: {
      name?: string;
      number?: string;
      email?: string;
      message?: string;
    } = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const rawPhone = formData.number.trim();
    const digitsOnly = rawPhone.replace(/\D/g, "");

    if (!name) {
      errors.name = "Please enter your name.";
    } else if (name.length < 2) {
      errors.name = "Name must be at least 2 characters.";
    } else if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
      errors.name = "Name can only contain letters and spaces.";
    }

    if (!rawPhone) {
      errors.number = "Please enter your phone number.";
    } else if (!/^[+]?[\d\s\-()]+$/.test(rawPhone)) {
      errors.number = "Phone number can only contain digits and + - ( ).";
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      errors.number = "Enter a valid phone number (10–15 digits).";
    }

    if (!email) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = "Please enter a valid email address (e.g. name@gmail.com).";
    }

    if (!message) {
      errors.message = "Please enter a message.";
    } else if (message.length < 10) {
      errors.message = "Message must be at least 10 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setContactData(data?.contactLinks);
      } catch (error) {
        console.error("Error fetching contact data:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopupMessage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const reset = () => {
    setFormData({
      name: "",
      number: "",
      email: "",
      message: "",
    });
    setFieldErrors({});
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!validateForm()) return;

    setSending(true);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/kkanishthika1@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            phone: formData.number.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            _subject: `New Portfolio Message from ${formData.name.trim()}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const data = await response.json();
      const isSuccess =
        response.ok && (data?.success === true || data?.success === "true");

      if (isSuccess) {
        reset();
        setPopupMessage(
          "Your message has been sent successfully! Thank you for reaching out — I will get back to you soon."
        );
      } else if (
        typeof data?.message === "string" &&
        data.message.toLowerCase().includes("activation")
      ) {
        setPopupMessage(
          'Almost ready! FormSubmit sent a one-time activation email to kkanishthika1@gmail.com. Please click "Activate Form" in that email once, and all messages will arrive straight in your inbox.'
        );
      } else {
        setErrorMsg(
          data?.message ||
            "Could not send the message right now. Please try again or email kkanishthika1@gmail.com directly."
        );
      }
    } catch {
      setErrorMsg(
        "Network error while sending the message. Please try again or email kkanishthika1@gmail.com directly."
      );
    } finally {
      setSending(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    if (fieldErrors[name as keyof typeof fieldErrors]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <section id="contact" className="no-print bg-[#021541]">
      <div className="container">
        <div className="pt-16 md:pt-24 pb-20">
          <ScrollReveal variant="clip-up">
            <div className="flex items-center justify-between gap-2 border-b border-[#FAF3E6]/40 pb-5 mb-9 md:mb-14">
              <h2 className="text-[#FAF3E6]">Contact Me</h2>
              <p className="text-xl text-[#6EC6CF]">( 07 )</p>
            </div>
          </ScrollReveal>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left: Contact form inputs */}
              <ScrollReveal variant="slide-left" delay={100}>
              <div className="flex flex-col gap-7 sm:gap-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className="block text-sm font-normal text-[#FAF3E6]/80 mb-1">
                      Name *
                    </label>
                    <input
                      required
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={`w-full bg-transparent border-b focus:outline-none py-2 text-[#FAF3E6] ${
                        fieldErrors.name
                          ? "border-red-400 focus:border-red-300"
                          : "border-[#FAF3E6]/35 focus:border-[#6EC6CF]"
                      }`}
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-red-300 mt-1.5">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="number" className="block text-sm font-normal text-[#FAF3E6]/80 mb-1">
                      Phone *
                    </label>
                    <input
                      required
                      aria-invalid={Boolean(fieldErrors.number)}
                      className={`w-full bg-transparent border-b focus:outline-none py-2 text-[#FAF3E6] ${
                        fieldErrors.number
                          ? "border-red-400 focus:border-red-300"
                          : "border-[#FAF3E6]/35 focus:border-[#6EC6CF]"
                      }`}
                      id="number"
                      type="tel"
                      name="number"
                      value={formData.number}
                      onChange={handleChange}
                    />
                    {fieldErrors.number && (
                      <p className="text-xs text-red-300 mt-1.5">
                        {fieldErrors.number}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-normal text-[#FAF3E6]/80 mb-1">
                    Email *
                  </label>
                  <input
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`w-full bg-transparent border-b focus:outline-none py-2 text-[#FAF3E6] ${
                      fieldErrors.email
                        ? "border-red-400 focus:border-red-300"
                        : "border-[#FAF3E6]/35 focus:border-[#6EC6CF]"
                    }`}
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-red-300 mt-1.5">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-normal text-[#FAF3E6]/80 mb-1">
                    Message *
                  </label>
                  <textarea
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`w-full bg-transparent border-b focus:outline-none py-2 text-[#FAF3E6] ${
                      fieldErrors.message
                        ? "border-red-400 focus:border-red-300"
                        : "border-[#FAF3E6]/35 focus:border-[#6EC6CF]"
                    }`}
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={2}
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-red-300 mt-1.5">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {errorMsg && (
                  <p className="text-sm text-red-300 font-medium">{errorMsg}</p>
                )}
              </div>
              </ScrollReveal>

              {/* Right: Heading, subtitle & social links */}
              <ScrollReveal variant="slide-right" delay={180}>
              <div className="flex flex-col gap-6 md:items-end md:text-right">
                <div className="flex flex-col gap-3 max-w-md">
                  <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#FAF3E6] leading-tight">
                    Let&apos;s Get in Touch.
                  </h3>
                  <p className="text-base sm:text-lg text-[#FAF3E6]/80 leading-relaxed">
                    Open to new opportunities, professional connections, and
                    meaningful collaborations.
                  </p>
                </div>

                <div className="flex flex-wrap md:justify-end gap-5 pt-1">
                  {contactData?.socialLinks?.map((value: any, index: any) => {
                    const isExternal = value?.href?.startsWith("http");
                    return (
                      <a
                        key={index}
                        className="text-base sm:text-lg font-medium text-[#6EC6CF] hover:text-[#FAF3E6] hover:underline underline-offset-4 transition-colors"
                        href={value?.href || "#!"}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                      >
                        {value?.title}
                      </a>
                    );
                  })}
                </div>
              </div>
              </ScrollReveal>
            </div>

            {/* Bottom row: Send Now parallel to email & phone */}
            <ScrollReveal variant="rise" delay={240}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-2">
              <button
                type="submit"
                disabled={sending}
                className="relative overflow-hidden cursor-pointer w-fit py-2.5 sm:py-3.5 md:py-4 px-6 sm:px-8 border border-[#FAF3E6] rounded-full group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 text-lg md:text-xl font-medium text-[#FAF3E6] group-hover:text-[#021541] transition-colors duration-300">
                  {sending ? "Sending..." : "Send Now"}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-6 lg:gap-11">
                {contactData?.contactInfo?.map((value: any, index: any) => (
                  <a
                    key={index}
                    href={value?.link || "#!"}
                    className="text-base lg:text-lg text-[#FAF3E6] font-normal border-b border-[#FAF3E6]/60 pb-2 hover:text-[#6EC6CF] hover:border-[#6EC6CF] transition-colors"
                  >
                    {value?.label}
                  </a>
                ))}
              </div>
            </div>
            </ScrollReveal>
          </form>
        </div>
      </div>

      {/* Confirmation Popup Modal */}
      {popupMessage && (
        <div
          className="fixed inset-0 z-[100] bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPopupMessage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Message sent confirmation"
        >
          <div
            className="bg-cream border border-mistGray rounded-2xl shadow-2xl max-w-md w-full p-7 sm:p-8 flex flex-col items-center text-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <Image
                src={getImgPath("/images/icon/success-icon.svg")}
                alt="success-icon"
                width={32}
                height={32}
              />
            </div>
            <h4 className="text-2xl font-bold text-black">Message Sent!</h4>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              {popupMessage}
            </p>
            <button
              type="button"
              onClick={() => setPopupMessage(null)}
              className="relative overflow-hidden cursor-pointer mt-2 py-2.5 px-8 border border-primary rounded-full group"
            >
              <span className="relative z-10 text-base font-medium text-primary group-hover:text-white transition-colors duration-300">
                Done
              </span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
