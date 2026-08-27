import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Programs", path: "/programs" },
    { label: "Courses", path: "/student/courses" },
    { label: "Library", path: "/student/library" },
    { label: "Pricing", path: "/pricing" },
    { label: "Subjects", path: "/subjects" },
    { label: "About", path: "/about" },
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Sidebar open hone par background scrolling disable
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Escape key press karne par sidebar close
  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscapeKey);

    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, []);

  return (
    <>
      {/* Main header */}
      <header className="relative z-40 w-full bg-bg-base shadow-sm">
        <nav
          className="
            mx-auto flex h-[70px] max-w-[1780px]
            items-center justify-between
            px-5
            sm:px-8
            lg:h-[88px] lg:px-10
            xl:px-16
          "
        >
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/icons/logo-v1.png"
              alt="iLearnAyu"
              className="
                h-[36px] w-[151px]
                object-contain object-left
                sm:h-[40px] sm:w-[167.5px]
              "
            />
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-10 lg:flex">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `
                    relative flex items-center
                    whitespace-nowrap
                    text-sm font-semibold
                    transition-colors duration-300
                    ${
                      isActive
                        ? "text-text-forth"
                        : "text-text-primary hover:text-text-forth"
                    }
                  `}
                >
                  {({ isActive }) => (
                    <>
                      {item.label}

                      {isActive && (
                        <span
                          className="
                            absolute -bottom-2 left-0
                            h-[2px] w-full
                            rounded-full bg-bg-primary
                          "
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop buttons */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <button
              onClick={() => {
                navigate("/login");
              }}
              type="button"
              className="
                rounded-[12px]
                border-[1.5px] border-bg-primary
                px-4 py-[7px]
                text-[14px] font-semibold text-text-forth
                transition-colors duration-300
                hover:bg-bg-primary hover:text-white
              "
            >
              Login
            </button>

            <button
              type="button"
              className="
                rounded-[12px] bg-bg-primary
                px-4 py-2
                text-[14px] font-semibold text-white
                shadow-[0_8px_18px_rgba(14,135,39,0.13)]
                transition-colors duration-300
                hover:bg-bg-hover-primary
              "
            >
              Download App
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="
              flex h-10 w-10 items-center justify-center
              rounded-lg text-text-primary
              transition-colors duration-300
              hover:bg-bg-primary/10 hover:text-text-forth
              lg:hidden
            "
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
          >
            <Menu size={25} strokeWidth={2} />
          </button>
        </nav>
      </header>

      {/* Mobile dark overlay */}
      <div
        onClick={closeMenu}
        className={`
          fixed inset-0 z-50 bg-black/40
          transition-opacity duration-300
          lg:hidden
          ${
            isMenuOpen
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }
        `}
      />

      {/* Mobile sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-[60]
          flex h-dvh w-[285px] max-w-[85%]
          flex-col bg-bg-base
          shadow-[8px_0_30px_rgba(0,0,0,0.12)]
          transition-transform duration-300 ease-in-out
          lg:hidden
          ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        aria-hidden={!isMenuOpen}
      >
        {/* Sidebar header */}
        <div
          className="
            flex h-[70px] items-center justify-between
            border-b border-bg-primary/10 px-5
          "
        >
          <Link to="/" onClick={closeMenu}>
            <img
              src="/icons/logo-v1.png"
              alt="iLearnAyu"
              className="
                h-[36px] w-[151px]
                object-contain object-left
              "
            />
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            className="
              flex h-9 w-9 items-center justify-center
              rounded-lg text-text-primary
              transition-colors duration-300
              hover:bg-bg-primary/10 hover:text-text-forth
            "
            aria-label="Close navigation menu"
          >
            <X size={23} strokeWidth={2} />
          </button>
        </div>

        {/* Mobile navigation */}
        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) => `
                    relative flex min-h-[48px] items-center
                    rounded-xl px-4
                    text-[15px] font-semibold
                    transition-colors duration-200
                    ${
                      isActive
                        ? "bg-bg-primary/10 text-text-forth"
                        : "text-text-primary hover:bg-bg-primary/10 hover:text-text-forth"
                    }
                  `}
                >
                  {({ isActive }) => (
                    <>
                      {item.label}

                      {isActive && (
                        <span
                          className="
                            absolute left-0 top-3
                            h-6 w-[3px]
                            rounded-r-full bg-bg-primary
                          "
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile buttons */}
        <div className="border-t border-bg-primary/10 p-5">
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={closeMenu}
              className="
                w-full rounded-xl
                border-[1.5px] border-bg-primary
                px-4 py-[10px]
                text-sm font-semibold text-text-forth
                transition-colors duration-300
                hover:bg-bg-primary hover:text-white
              "
            >
              Login
            </button>

            <button
              type="button"
              onClick={closeMenu}
              className="
                w-full rounded-xl bg-bg-primary
                px-4 py-[11px]
                text-sm font-semibold text-white
                shadow-[0_8px_18px_rgba(14,135,39,0.13)]
                transition-colors duration-300
                hover:bg-bg-hover-primary
              "
            >
              Download App
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Header;
