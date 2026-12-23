
import { useEffect, useState } from "react";
import logo from "../../assets/Logo/Logo-Full-Light.png";
import NavbarLinks from "../../data/navbar-links.js";
import { Link, useLocation, matchPath } from "react-router-dom";
import { useSelector } from "react-redux";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FiMenu, FiX } from "react-icons/fi";
import ProfileDropDown from "../core/Auth/ProfileDropDown";
import { apiConnector } from "../../services/apiConnector.js";
import { categories } from "../../services/apis.js";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const Navbar = () => {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);
    const { totalItems } = useSelector((state) => state.cart);

    const location = useLocation();

    const [subLinks, setSubLinks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileCatalogOpen, setMobileCatalogOpen] = useState(false);

    const fetchSubLinks = async () => {
        setLoading(true);

        try {
            const result = await apiConnector(
                "GET",
                categories.CATEGORIES_API
            );

            const categoryData = result?.data?.allCategory;

            setSubLinks(
                Array.isArray(categoryData) ? categoryData : []
            );
        } catch (error) {
            console.error("Could not fetch Category:", error);
            setSubLinks([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubLinks();
    }, []);

    // Close mobile menu whenever route changes
    useEffect(() => {
        setMobileMenuOpen(false);
        setMobileCatalogOpen(false);
    }, [location.pathname]);

    const matchRoute = (route) => {
        return route
            ? matchPath({ path: route, end: true }, location.pathname)
            : false;
    };

    const getCategoryPath = (name) =>
        `/catalog/${name.split(" ").join("-").toLowerCase()}`;

    return (
        <header className="relative z-50 w-full border-b border-b-richblack-700 bg-richblack-900">
            <div className="mx-auto flex min-h-14 w-11/12 max-w-maxContent items-center justify-between gap-4">

                {/* Logo */}
                <Link to="/" className="shrink-0">
                    <img
                        src={logo}
                        alt="StudyNotion Logo"
                        width={160}
                        height={42}
                        className="h-auto w-[135px] sm:w-[150px] lg:w-[160px]"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:block">
                    <ul className="flex items-center gap-5 lg:gap-6 text-richblack-25">
                        {NavbarLinks.map((link, index) => (
                            <li key={index}>
                                {link.title === "Catalog" ? (
                                    <div className="group relative flex items-center gap-1">
                                        <button
                                            type="button"
                                            className="flex items-center gap-1 py-4"
                                        >
                                            {link.title}
                                            <IoIosArrowDropdownCircle />
                                        </button>

                                        <div
                                            className="invisible absolute left-1/2 top-full z-50 mt-0 w-[280px] -translate-x-1/2 rounded-md bg-richblack-5 p-4 text-richblack-900 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100"
                                        >
                                            <div className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-richblack-5" />

                                            <div className="relative z-10 max-h-72 overflow-y-auto">
                                                {loading ? (
                                                    <p className="text-center text-sm">
                                                        Loading categories...
                                                    </p>
                                                ) : subLinks.length > 0 ? (
                                                    subLinks.map((subLink) => (
                                                        <Link
                                                            to={getCategoryPath(subLink.name)}
                                                            key={subLink._id}
                                                            className="block rounded px-2 py-2 text-richblack-900 hover:text-yellow-700"
                                                        >
                                                            {subLink.name}
                                                        </Link>
                                                    ))
                                                ) : (
                                                    <p className="text-sm">
                                                        No categories available
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        to={link?.path}
                                        className={`py-4 ${
                                            matchRoute(link?.path)
                                                ? "text-yellow-25"
                                                : "text-richblack-25"
                                        }`}
                                    >
                                        {link.title}
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Desktop Account Actions */}
                <div className="hidden items-center gap-4 md:flex">
                    {user && user?.accountType !== "Instructor" && (
                        <Link
                            to="/dashboard/cart"
                            className="relative text-xl"
                            aria-label="Shopping cart"
                        >
                            <AiOutlineShoppingCart />

                            {totalItems > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-yellow-25 px-1 text-xs text-richblack-900">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                    )}

                    {!token && (
                        <>
                            <Link
                                to="/login"
                                className="rounded-md border border-richblack-700 bg-richblack-800 px-3 py-2 text-richblack-100 transition-colors hover:bg-richblack-700"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="rounded-md border border-richblack-700 bg-richblack-800 px-3 py-2 text-richblack-100 transition-colors hover:bg-richblack-700"
                            >
                                SignUp
                            </Link>
                        </>
                    )}

                    {token && <ProfileDropDown />}
                </div>

                {/* Mobile Actions */}
                <div className="flex items-center gap-4 md:hidden">
                    {user && user?.accountType !== "Instructor" && (
                        <Link
                            to="/dashboard/cart"
                            className="relative text-xl text-richblack-25"
                            aria-label="Shopping cart"
                        >
                            <AiOutlineShoppingCart />

                            {totalItems > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-yellow-25 px-1 text-xs text-richblack-900">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                    )}

                    {token && <ProfileDropDown />}

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-2xl text-richblack-25"
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {mobileMenuOpen && (
                <div className="border-t border-richblack-700 bg-richblack-900 px-[5%] py-4 md:hidden">
                    <nav>
                        <ul className="flex flex-col gap-2 text-richblack-25">

                            {NavbarLinks.map((link, index) => (
                                <li key={index}>
                                    {link.title === "Catalog" ? (
                                        <div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setMobileCatalogOpen(!mobileCatalogOpen)
                                                }
                                                className="flex w-full items-center justify-between rounded-md px-3 py-3 text-left"
                                            >
                                                {link.title}
                                                <IoIosArrowDropdownCircle
                                                    className={`transition-transform ${
                                                        mobileCatalogOpen
                                                            ? "rotate-180"
                                                            : ""
                                                    }`}
                                                />
                                            </button>

                                            {mobileCatalogOpen && (
                                                <div className="ml-3 mt-1 max-h-56 space-y-1 overflow-y-auto rounded-md bg-richblack-800 p-3">
                                                    {loading ? (
                                                        <p className="text-sm">
                                                            Loading categories...
                                                        </p>
                                                    ) : subLinks.length > 0 ? (
                                                        subLinks.map((subLink) => (
                                                            <Link
                                                                key={subLink._id}
                                                                to={getCategoryPath(subLink.name)}
                                                                className="block rounded px-2 py-2 text-sm hover:text-yellow-25"
                                                            >
                                                                {subLink.name}
                                                            </Link>
                                                        ))
                                                    ) : (
                                                        <p className="text-sm">
                                                            No categories available
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <Link
                                            to={link?.path}
                                            className={`block rounded-md px-3 py-3 ${
                                                matchRoute(link?.path)
                                                    ? "text-yellow-25"
                                                    : "text-richblack-25"
                                            }`}
                                        >
                                            {link.title}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {!token && (
                        <div className="mt-4 flex gap-3 border-t border-richblack-700 pt-4">
                            <Link
                                to="/login"
                                className="flex-1 rounded-md border border-richblack-700 bg-richblack-800 px-3 py-2 text-center text-richblack-100"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="flex-1 rounded-md border border-richblack-700 bg-richblack-800 px-3 py-2 text-center text-richblack-100"
                            >
                                SignUp
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;
