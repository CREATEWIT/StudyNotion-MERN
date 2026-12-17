
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import RenderCartCourses from "./RenderCartCourses.jsx";
import RenderTotalAmount from "./RenderTotalAmount.jsx";

export default function Cart() {
    const { total, totalItems } = useSelector((state) => state.cart);

    const isCartEmpty = totalItems === 0;

    return (
        <div className="min-h-screen bg-richblack-900 px-4 py-10 text-white sm:px-8 lg:px-16">

            {/* Page Heading */}
            <div className="mx-auto max-w-7xl">
                <h1 className="text-3xl font-semibold text-richblack-5 sm:text-4xl">
                    Your Cart
                </h1>

                <div className="mt-3 flex items-center gap-2 text-sm text-richblack-300">
                    <span>Home</span>
                    <span>/</span>
                    <span className="text-yellow-50">Shopping Cart</span>
                </div>

                <div className="mt-8 border-b border-richblack-700 pb-4">
                    <p className="text-lg font-medium text-richblack-5">
                        {totalItems} {totalItems === 1 ? "Course" : "Courses"} in Cart
                    </p>
                </div>

                {isCartEmpty ? (
                    /* Empty Cart */
                    <div className="flex min-h-[400px] flex-col items-center justify-center text-center">

                        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-richblack-800">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="42"
                                height="42"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-yellow-50"
                            >
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>
                        </div>

                        <h2 className="text-2xl font-semibold">
                            Your cart is empty
                        </h2>

                        <p className="mt-3 max-w-md text-richblack-300">
                            Looks like you haven't added any courses yet.
                            Explore our courses and start learning something new.
                        </p>

                        <Link
                            to="/"
                            className="mt-7 rounded-lg bg-yellow-50 px-7 py-3 font-semibold text-richblack-900 transition-all duration-200 hover:bg-yellow-100"
                        >
                            Explore Courses
                        </Link>
                    </div>
                ) : (
                    /* Cart Content */
                    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_350px]">

                        {/* Course List */}
                        <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-4 sm:p-6">
                            <RenderCartCourses />
                        </div>

                        {/* Order Summary */}
                        <div className="h-fit rounded-xl border border-richblack-700 bg-richblack-800 p-5 sm:p-6">
                            <div className="mb-5 border-b border-richblack-700 pb-4">
                                <p className="text-sm font-medium text-richblack-300">
                                    Total Amount
                                </p>

                                <p className="mt-2 text-3xl font-bold text-yellow-50">
                                    ₹{Number(total || 0).toLocaleString("en-IN")}
                                </p>
                            </div>

                            <RenderTotalAmount />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
