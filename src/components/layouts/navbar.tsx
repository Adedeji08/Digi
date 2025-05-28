import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { LogoIcon, SearchIcon } from "../../assets/icons";
import { RxCaretRight } from "react-icons/rx";
import classNames from "classnames";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [height, setHeight] = useState("80px");
  const isLoggedIn = localStorage.getItem("token");
  const location = useLocation();
  const pathname = location.pathname;
  const logoLink = isLoggedIn ? "/dashboard" : "/";
  const [isNavOpen, setIsNavOpen] = useState(false);

  const mobileNavHandler = () => {
    setIsNavOpen((prev) => !prev);
    setHeight((prev) => (prev === "80px" ? "100vh" : "80px"));
  };

  useEffect(() => {
    if (height === "100vh") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [height]);

  const routes = [
  
    {
      name: "Explore",
      href: "/#explore",
    },
    {
      name: "Pricing",
      href: "/pricing",
    },
  ];

  return (
    <nav className="fixed top-0 w-full border-b bg-white px-4 md:px-6 lg:px-[5rem] z-50 h-[80px] flex items-center justify-between">
      <div className="flex items-center gap-2 md:gap-8 w-[60%]">
        <Link to={logoLink} className="flex items-center">
          <LogoIcon />
        </Link>

        <div className="relative hidden md:flex w-full max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="What do you want to learn?"
            className="w-full rounded-md border px-10 py-2 text-sm text-gray-700 focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6">
        {!isLoggedIn ? (
          <>
            {/* Use routes array for desktop navigation */}
            {routes.map((route) => (
              <Link
                key={route.name}
                to={route.href}
                className={classNames("text-[#1E2939] text-sm font-medium", {
                  "text-[#193CB8]": pathname === route.href,
                })}
              >
                {route.name}
              </Link>
            ))}
            <Link to="/signin" className="text-sm font-medium text-[#193CB8]">
              Log in
            </Link>
            <Link
              to="/signup"
              className="bg-[#00A63E] text-white px-4 py-2 text-sm font-medium rounded-md"
            >
              Sign up free
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-6">
            {/* Use routes array for desktop navigation when logged in */}
            {routes.map((route) => (
              <Link
                key={route.name}
                to={route.href}
                className={classNames("text-[#1E2939] text-sm font-medium", {
                  "text-[#193CB8]": pathname === route.href,
                })}
              >
                {route.name}
              </Link>
            ))}
            <div className="relative">
              <span className="flex">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="#FF9B21"
                    stroke="#FF9B21"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="absolute -top-2 -right-2 bg-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold text-orange-500">
                20
              </span>
            </div>
            <div className="relative">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
                  stroke="#1E2939"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21"
                  stroke="#1E2939"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-600 rounded-full"></span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-medium">
                AA
              </div>
              <span className="hidden lg:inline text-sm font-medium">
                Ako Agenmennon
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="#1E2939"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu button */}
      <button className="md:hidden text-gray-700" onClick={mobileNavHandler}>
        {isNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile search bar - visible when navbar is collapsed */}
      <div
        className="absolute top-[80px] left-0 w-full md:hidden bg-white px-4 py-3 border-b"
        style={{ display: height === "80px" ? "none" : "block" }}
      >
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="What do you want to learn?"
            className="w-full rounded-md border px-10 py-2 text-sm text-gray-700 focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-col space-y-4">
          {!isLoggedIn ? (
            <>
              {routes.map((route) => (
                <Link
                  key={route.name}
                  to={route.href}
                  className={classNames(
                    "text-[#1E2939] text-base font-medium py-2",
                    {
                      "text-[#193CB8]": pathname === route.href,
                    }
                  )}
                >
                  {route.name}
                </Link>
              ))}

              <div className="flex flex-col space-y-3 pt-4">
                <Link
                  to="/signin"
                  className="text-base font-medium text-[#193CB8] border border-[#193CB8] rounded-md py-2 text-center"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="bg-[#00A63E] text-white py-2 text-base font-medium rounded-md text-center"
                >
                  Sign up free
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-medium">
                    AA
                  </div>
                  <span className="text-base font-medium">Ako Agenmennon</span>
                </div>
                {/* <RxCaretRight size={24} /> */}
              </div>
              {routes.map((route) => (
                <Link
                  key={route.name}
                  to={route.href}
                  className={classNames(
                    "text-[#1E2939] text-base font-medium py-2",
                    {
                      "text-[#193CB8]": pathname === route.href,
                    }
                  )}
                >
                  {route.name}
                </Link>
              ))}
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
