import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets, menuLinks } from "../assets/assets";

const Navbar = ({ setShowLogin }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // lock body scroll when menu is open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // close menu on navigation
  useEffect(() => {
    if (open) setOpen(false);
    // restore scroll in case
    document.body.style.overflow = "";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <div
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-borderColor relative transition-all ${
        location.pathname === "/" && "bg-light"
      } `}
    >
      <Link to={"/"} onClick={() => setOpen(false)}>
        <img src={assets.logo} alt="logo" className="h-8" />
      </Link>

      {/* Desktop / large nav (keeps original layout) */}
      <div className="hidden sm:flex items-center gap-6">
        {menuLinks.map((link, index) => (
          <Link to={link.path} key={index} className="hover:underline">
            {link.name}
          </Link>
        ))}

        <div className="hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56">
          <input
            type="text"
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            placeholder="Search..."
          />
          <img src={assets.search_icon} alt="search" />
        </div>

        <div className="flex items-center gap-6">
          <button onClick={() => navigate("/owner")} className="cursor-pointer">
            Dashboard
          </button>
          <button
            onClick={() => setShowLogin(true)}
            className="cursor-pointer px-4 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg"
          >
            Login
          </button>
        </div>
      </div>

      {/* Mobile: menu toggle */}
      <button
        className="sm:hidden cursor-pointer"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
      </button>

      {/* Mobile overlay + panel */}
      {/* overlay */}
      <div
        className={`sm:hidden fixed inset-0 z-40 transition-opacity ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      >
        <div className={`absolute inset-0 bg-black/40`} />
      </div>

      {/* panel */}
      <aside
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        className={`sm:hidden fixed top-0 right-0 h-screen z-50 w-100 max-w-full bg-white transition-transform transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-borderColor">
          <Link to="/" onClick={() => setOpen(false)}>
            <img src={assets.logo} alt="logo" className="h-8" />
          </Link>

          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="p-2"
          >
            <img src={assets.close_icon} alt="close" />
          </button>
        </div>

        <nav className="p-6">
          <ul className="flex flex-col gap-6">
            {menuLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="text-gray-700 block"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <button
              onClick={() => {
                setOpen(false);
                navigate("/owner");
              }}
              className="w-full text-left text-gray-700"
            >
              Dashboard
            </button>
          </div>

          <div className="mt-8">
            <button
              onClick={() => {
                setOpen(false);
                setShowLogin(true);
              }}
              className="px-6 py-3 bg-primary text-white rounded-lg w-full text-center"
            >
              Login
            </button>
          </div>
        </nav>
      </aside>
    </div>
  );
};

export default Navbar;
