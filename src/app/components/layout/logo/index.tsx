import Link from "next/link";

interface LogoProps {
  variant?: "default" | "light";
}

const Logo = ({ variant = "default" }: LogoProps) => {
  return (
    <Link
      href="#hero"
      className="font-bold text-2xl tracking-tight leading-none relative z-10 inline-flex items-baseline"
      aria-label="Kani home"
    >
      <span className={variant === "light" ? "text-[#FAF3E6]" : "text-primary"}>
        Ka
      </span>
      <span className={variant === "light" ? "text-[#6EC6CF]" : "text-accent"}>
        ni
      </span>
    </Link>
  );
};

export default Logo;
