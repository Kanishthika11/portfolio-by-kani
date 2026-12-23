import Logo from "../logo";

const Footer = () => {
  return (
    <footer className="py-6 sm:py-14 flex items-center justify-center bg-[#021541]">
      <div className="container">
        <div className="flex flex-col gap-1.5 items-center sm:items-start">
          <div className="relative flex items-center w-full">
            <div className="flex-grow h-px bg-[#FAF3E6]/35" />
            <div className="mx-4">
              <Logo variant="light" />
            </div>
            <div className="flex-grow h-px bg-[#FAF3E6]/35" />
          </div>
          <p className="text-sm text-[#FAF3E6]/75 mt-2 self-center">
            © 2026 K Kanishthika
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
