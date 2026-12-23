import Link from "next/link";

const Logo = () => {
  return (
    <Link
      href="#hero"
      className="font-bold text-2xl tracking-tight leading-none relative z-10 inline-flex items-baseline"
      aria-label="Kani home"
    >
      <span className="text-primary">Ka</span>
      <span className="text-accent">ni</span>
    </Link>
  );
};

export default Logo;
