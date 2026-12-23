
import { FaStar } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";

import { removeFromCart } from "../../../../slices/cartSlice.js";

const RenderCartCourses = () => {
    const { cart } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    if (!cart.length) {
        return null;
    }

    return (
        <div className="flex min-w-0 flex-col gap-6">

            {cart.map((course) => {
                const reviews = course?.ratingAndReviews ?? [];

                const averageRating = reviews.length
                    ? reviews.reduce(
                        (sum, review) => sum + Number(review.rating || 0),
                        0
                    ) / reviews.length
                    : 0;

                return (
                    <div
                        key={course._id}
                        className="flex min-w-0 flex-col gap-4 border-b border-richblack-700 pb-6 last:border-none last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                    >

                        {/* Course Information */}
                        <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row">

                            <img
                                src={course?.thumbnail}
                                alt={course?.courseName || "Course thumbnail"}
                                className="h-44 w-full shrink-0 rounded-xl object-cover sm:h-28 sm:w-40 lg:w-44"
                            />

                            <div className="flex min-w-0 flex-col gap-2">

                                <h3 className="break-words text-base font-semibold text-richblack-5 sm:text-lg">
                                    {course?.courseName}
                                </h3>

                                <p className="text-sm text-richblack-300">
                                    {course?.category?.name || "Uncategorized"}
                                </p>

                                {/* Rating */}
                                <div className="flex flex-wrap items-center gap-2">

                                    <span className="font-semibold text-yellow-100">
                                        {averageRating
                                            ? averageRating.toFixed(1)
                                            : "No rating"}
                                    </span>

                                    <div
                                        className="flex gap-1"
                                        aria-label={
                                            averageRating
                                                ? `${averageRating.toFixed(1)} out of 5 stars`
                                                : "No ratings"
                                        }
                                    >
                                        {Array.from({ length: 5 }, (_, index) => (
                                            <FaStar
                                                key={index}
                                                className={
                                                    index < Math.round(averageRating)
                                                        ? "text-yellow-50"
                                                        : "text-richblack-500"
                                                }
                                            />
                                        ))}
                                    </div>

                                    <span className="text-xs text-richblack-400">
                                        ({reviews.length} ratings)
                                    </span>

                                </div>

                                <p className="text-xs text-richblack-400">
                                    Lifetime access to course content
                                </p>

                            </div>
                        </div>

                        {/* Price and Remove */}
                        <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">

                            <p className="text-xl font-bold text-yellow-50">
                                ₹{Number(course?.price || 0).toLocaleString("en-IN")}
                            </p>

                            <button
                                type="button"
                                onClick={() => dispatch(removeFromCart(course._id))}
                                aria-label={`Remove ${course?.courseName || "course"} from cart`}
                                className="flex items-center gap-2 rounded-lg border border-pink-700/40 bg-pink-900/20 px-4 py-2.5 text-sm font-medium text-pink-200 transition hover:bg-pink-900/40"
                            >
                                <RiDeleteBin6Line size={17} />
                                Remove
                            </button>

                        </div>
                    </div>
                );
            })}

        </div>
    );
};

export default RenderCartCourses;
