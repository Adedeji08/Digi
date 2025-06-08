import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import {
  BestSeller1,
  BestSeller2,
  BestSeller3,
  BestSeller4,
  LogoIcon,
  LogoutIcon,
  ProfileIcon,
  SearchIcon,
  SettingsIcon,
} from "../../assets/icons";
import { RxCaretRight } from "react-icons/rx";
import classNames from "classnames";
import { Menu, X } from "lucide-react";
import { signOut } from "../../utils/function";
import { Profile } from "../types";
import { useSearch } from "../search";
import { useDebounce } from "use-debounce";
import { showToast } from "../toast";

interface UserProfile {
  user?: Profile | null;
}

const Navbar = ({ user }: UserProfile) => {
  const navigate = useNavigate();
  const [height, setHeight] = useState("80px");
  const isLoggedIn = localStorage.getItem("token");
  const location = useLocation();
  const pathname = location.pathname;
  const logoLink = isLoggedIn ? "/dashboard" : "/";
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  // Use search context
  const {
    searchQuery,
    setSearchQuery,
    highlightSearch,
    triggerSearchHighlight,
  } = useSearch();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [debouncedSearchQuery] = useDebounce(searchQuery, 300);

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
      onClick: (e: any) => {
        e.preventDefault();
        triggerSearchHighlight();
      },
    },
    {
      name: "Pricing",
      href: "/pricing",
    },
  ];

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  const handleSearchChange = (e: any) => {
    setSearchQuery(e.target.value);
  };

  // Handler for when user clicks on a course suggestion
  const handleCourseClick = (course: any) => {
    if (!isLoggedIn) {
      showToast("Please login to preview courses", true, {
        position: "top-right",
      });
      navigate("/signin");
    } else {
      setSearchQuery(course.title);
      navigate("/courses");
      triggerSearchHighlight();
    }

    // Close search dropdown
    setIsSearchFocused(false);
  };

  const filteredCourses = useMemo(() => {
    if (!debouncedSearchQuery.trim()) {
      return [];
    }

    const query = debouncedSearchQuery.toLowerCase();
    return [
      {
        id: 1,
        title: "Introduction to Web Development",
        instructor: "Maria Gabriel",
        image: <BestSeller1 />,
        category: "Technology",
        level: "Beginner",
        duration: "8 weeks",
        badgeText: "Bestseller",
        rating: 4.7,
      },
      {
        id: 2,
        title: "Data Science Fundamentals",
        instructor: "David Njuguna",
        image: <BestSeller2 />,
        category: "Data Science",
        level: "Intermediate",
        duration: "10 weeks",
        badgeText: "Bestseller",
        rating: 4.5,
      },
      {
        id: 3,
        title: "Mobile App Development with Flutter",
        instructor: "Amara Diallo",
        image: <BestSeller3 />,
        category: "Technology",
        level: "Intermediate",
        duration: "12 weeks",
        badgeText: "Bestseller",
        rating: 4.6,
      },
      {
        id: 4,
        title: "Digital Marketing Essentials",
        instructor: "Brian Kiprop",
        image: <BestSeller4 />,
        category: "Marketing",
        level: "Beginner",
        duration: "6 weeks",
        badgeText: "Bestseller",
        badgeColor: "bg-[#D1FAE5] text-[#059669]",
        rating: 4.8,
      },
      {
        id: 5,
        title: "Cyber Security",
        instructor: "Brian Kiprop",
        image: <BestSeller4 />,
        category: "Marketing",
        level: "Professional",
        duration: "9 weeks",
        badgeText: "Bestseller",
        badgeColor: "bg-[#D1FAE5] text-[#059669]",
        rating: 4.8,
      },
       {
        id: 6,
        title: "UX Design Fundamentals",
        instructor: "Brian Kiprop",
        image: <BestSeller4 />,
        category: "Technology",
        level: "Professional",
        duration: "3 weeks",
        badgeText: "Bestseller",
        badgeColor: "bg-[#D1FAE5] text-[#059669]",
        rating: 4.8,
      },
        {
        id: 7,
        title: "Responsive Web Design",
        instructor: "Ryan Kiprop",
        image: <BestSeller4 />,
        category: "Technology",
        level: "Professional",
        duration: "14 weeks",
        badgeText: "Bestseller",
        badgeColor: "bg-[#D1FAE5] text-[#059669]",
        rating: 4.8,
      },
        {
        id: 8,
        title: "The Psychology of UX: Designing for Human Behaviour",
        instructor: "Ryan Kiprop",
        image: <BestSeller4 />,
        category: "Technology",
        level: "Professional",
        duration: "14 weeks",
        badgeText: "Bestseller",
        badgeColor: "bg-[#D1FAE5] text-[#059669]",
        rating: 4.8,
      },
    ].filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.level.toLowerCase().includes(query)
    );
  }, [debouncedSearchQuery]);

  return (
    <nav className="top-0 border-b px-4 h-[76px] md:px-20 bg-white z-50 py-6 flex justify-between items-center">
      <div className="relative hidden md:flex gap-3 w-full max-w-md">
        {!isLoggedIn && <LogoIcon />}

        <div
          className={classNames(
            "rounded-md border w-full px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring focus:ring-blue-300 flex transition-all duration-300",
            {
              "ring-2 ring-blue-400 border-blue-400 shadow-lg": highlightSearch,
            }
          )}
        >
          <span className="mt-1">
            <SearchIcon />
          </span>

          <input
            data-search-input
            type="text"
            placeholder="What do you want to learn?"
            className="w-full pl-2 outline-none"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            // onKeyDown={(e) => {
            //   if (e.key === "Enter" && searchQuery.trim()) {
            //     if (!isLoggedIn) {
            //       showToast("Please login to preview courses", true, {
            //         position: "top-right",
            //       });
            //       navigate("/signin");
            //     } else {
            //       navigate("/courses");
            //       triggerSearchHighlight();
            //     }
            //   }
            // }}
          />
        </div>
      </div>

      {isSearchFocused && debouncedSearchQuery && (
        <div className="absolute z-50 mt-56 w-[40%] bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
          {filteredCourses.length > 0 ? (
            <ul className="py-1">
              {filteredCourses.map((course) => (
                <li key={course.id}>
                  <button
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex justify-between items-center"
                    onClick={() => handleCourseClick(course)}
                  >
                    <div>
                      <div className="font-medium">{course.title}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {course.level} level
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-gray-500">
              No courses found for "{debouncedSearchQuery}"
            </div>
          )}
        </div>
      )}

      <div className="hidden md:flex items-center gap-6">
        {!isLoggedIn ? (
          <>
            {routes.map((route) => (
              <Link
                key={route.name}
                to={route.href}
                onClick={route.onClick}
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
          <div className="flex items-center gap-4">
            {/* Streak/Points Icon with Badge */}
            <div className="relative">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 21.6C10 21.6 8.30005 20.9 6.90005 19.5C5.50005 18.1 4.80005 16.4 4.80005 14.4C4.80005 12.85 5.25422 11.2584 6.16255 9.62505C7.07088 7.99172 8.33338 6.50838 9.95005 5.17505C10.4 4.79172 10.8542 4.68755 11.3125 4.86255C11.7709 5.03755 12 5.39172 12 5.92505V6.57505C12 7.07505 12.175 7.50005 12.525 7.85005C12.875 8.20005 13.3 8.37505 13.8 8.37505C14.05 8.37505 14.2834 8.33338 14.5 8.25005C14.7167 8.16672 14.8917 8.04172 15.025 7.87505C15.1917 7.67505 15.4042 7.55838 15.6625 7.52505C15.9209 7.49172 16.1417 7.55838 16.325 7.72505C17.2084 8.49172 17.9084 9.47505 18.425 10.675C18.9417 11.875 19.2 13.1167 19.2 14.4C19.2 16.4 18.5 18.1 17.1 19.5C15.7 20.9 14 21.6 12 21.6ZM6.60005 14.4C6.60005 15.15 6.75422 15.8625 7.06255 16.5375C7.37088 17.2125 7.83338 17.8417 8.45005 18.425C8.43338 18.325 8.42088 18.2334 8.41255 18.15C8.40422 18.0667 8.40005 17.9917 8.40005 17.925C8.40005 17.5084 8.47922 17.1 8.63755 16.7C8.79588 16.3 9.02505 15.9334 9.32505 15.6L12 12.6L14.675 15.6C14.975 15.9334 15.2042 16.3 15.3625 16.7C15.5209 17.1 15.6 17.5084 15.6 17.925C15.6 18.0084 15.5959 18.0917 15.5875 18.175C15.5792 18.2584 15.5667 18.35 15.55 18.45C16.1334 17.9667 16.5875 17.3709 16.9125 16.6625C17.2375 15.9542 17.4 15.2 17.4 14.4C17.4 13.5167 17.2542 12.6667 16.9625 11.85C16.6709 11.0334 16.25 10.2834 15.7 9.60005C15.4167 9.78338 15.1125 9.92505 14.7875 10.025C14.4625 10.125 14.1334 10.175 13.8 10.175C12.9334 10.175 12.1709 9.90838 11.5125 9.37505C10.8542 8.84172 10.4417 8.15005 10.275 7.30005C9.07505 8.41672 8.16255 9.57505 7.53755 10.775C6.91255 11.975 6.60005 13.1834 6.60005 14.4ZM12 15.3L10.675 16.8C10.525 16.9834 10.4084 17.175 10.325 17.375C10.2417 17.575 10.2 17.7834 10.2 18C10.2 18.5 10.375 18.925 10.725 19.275C11.075 19.625 11.5 19.8 12 19.8C12.5 19.8 12.925 19.625 13.275 19.275C13.625 18.925 13.8 18.5 13.8 18C13.8 17.7834 13.7625 17.575 13.6875 17.375C13.6125 17.175 13.4917 16.9834 13.325 16.8L12 15.3Z"
                  fill="#FF8904"
                />
              </svg>

              <span className="absolute -top-1 -right-5 text-black text-xs font-bold px-1.5 py-0.5 rounded text-center">
                20
              </span>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
                    stroke="#6B7280"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21"
                    stroke="#6B7280"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>

            {/* User Profile Dropdown */}
            <div className="relative ">
              <button
                className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors"
                onClick={() => setProfileDropdownOpen((prev) => !prev)}
              >
                <div className="w-8 h-8 rounded-full bg-[#4A90E2] text-white flex items-center justify-center text-sm font-semibold">
                  <span className="text-white text-sm font-medium">
                    {user?.fullname
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)}
                  </span>
                </div>
                <span className="hidden lg:inline text-sm font-medium text-gray-900">
                  {user?.fullname}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`transition-transform ${
                    profileDropdownOpen ? "rotate-180" : ""
                  }`}
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="#6B7280"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <ul className="py-1 text-sm text-gray-700">
                    <li>
                      <button
                        className="w-full flex gap-2 text-left px-4 py-2 hover:bg-gray-100"
                        // onClick={() => navigate("/profile")}
                      >
                        <ProfileIcon />
                        Profile
                      </button>
                    </li>
                    <li>
                      <button
                        className="w-full flex gap-2 text-left px-4 py-2 hover:bg-gray-100"
                        // onClick={() => navigate("/settings")}
                      >
                        <SettingsIcon />
                        Settings
                      </button>
                    </li>
                    <li>
                      <button
                        className="w-full text-left flex gap-2 px-4 py-2 text-red-600 hover:bg-gray-100"
                        onClick={handleSignOut}
                      >
                        <LogoutIcon />
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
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
            data-search-input
            type="text"
            placeholder="What do you want to learn?"
            className={classNames(
              "w-full rounded-md border px-10 py-2 text-sm text-gray-700 focus:outline-none transition-all duration-300",
              {
                "ring-2 ring-blue-400 border-blue-400 shadow-lg":
                  highlightSearch,
              }
            )}
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        <div className="mt-4 flex flex-col space-y-4">
          {!isLoggedIn ? (
            <>
              {routes.map((route) => (
                <Link
                  key={route.name}
                  to={route.href}
                  onClick={route.onClick}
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
                  <div className="w-8 h-8 rounded-full bg-[#4A90E2] text-white flex items-center justify-center text-sm font-medium">
                    AA
                  </div>
                  <span className="text-base font-medium">Ako Agenmennon</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
