
import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { apiConnector } from "../../services/apiConnector.js";
import { ratingsEndpoints } from "../../services/apis.js";

import { Rating } from "react-simple-star-rating";

const ReviewSlider = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all reviews
    useEffect(() => {
        const fetchAllReviews = async () => {
            try {
                const { data } = await apiConnector(
                    "GET",
                    ratingsEndpoints.REVIEWS_DETAILS_API
                );

                console.log("Reviews response:", data);

                if (data?.success && Array.isArray(data?.data)) {
                    setReviews(data.data);
                }
            } catch (error) {
                console.error("Failed to fetch reviews:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllReviews();
    }, []);

    // Loading state
    if (loading) {
        return (
            <div className="flex justify-center py-10 text-richblack-300">
                Loading reviews...
            </div>
        );
    }

    // Empty state
    if (reviews.length === 0) {
        return (
            <div className="py-10 text-center text-richblack-300">
                No reviews available yet.
            </div>
        );
    }

    return (
        <section className="w-full bg-richblack-900 py-12 text-white">
            <div className="mx-auto w-11/12 max-w-maxContent">

                {/* Heading */}
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold text-white">
                        Student Reviews
                    </h2>

                    <p className="mt-2 text-sm text-richblack-300">
                        What our students say about their learning experience
                    </p>
                </div>

                {/* Review Slider */}
                <Swiper
                    modules={[Autoplay, Pagination]}
                    slidesPerView={1}
                    spaceBetween={24}
                    loop={true}
                    speed={700}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className="w-full !pb-12"
                >
                    {reviews.map((review) => (
                        <SwiperSlide key={review._id}>
                            <div className="flex h-full min-h-[190px] flex-col rounded-xl border border-richblack-700 bg-richblack-800 p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-yellow-50">

                                {/* User Profile */}
                                <div className="flex items-center gap-3">

                                    <img
                                        src={
                                            review?.user?.image ||
                                            `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
                                                `${review?.user?.firstName || ""} ${review?.user?.lastName || ""}`
                                            )}`
                                        }
                                        alt="Profile"
                                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                                    />

                                    <div className="min-w-0">
                                        <h3 className="truncate text-base font-semibold text-white">
                                            {review?.user?.firstName}{" "}
                                            {review?.user?.lastName}
                                        </h3>

                                        <p className="mt-1 truncate text-xs text-richblack-300">
                                            {review?.course?.courseName}
                                        </p>
                                    </div>
                                </div>

                                {/* Review Text */}
                                <p className="mt-5 flex-1 text-sm leading-6 text-richblack-100">
                                    {review?.review}
                                </p>

                                {/* Rating */}
                                <div className="mt-5 flex items-center gap-3 border-t border-richblack-700 pt-4">

                                    <span className="text-sm font-semibold text-yellow-50">
                                        {(Number(review?.rating) || 0).toFixed(1)}
                                    </span>

                                    <Rating
                                        initialValue={
                                            Number(review?.rating) || 0
                                        }
                                        readonly={true}
                                        size={20}
                                        fillColor="#FFD700"
                                        emptyColor="#4B5563"
                                        style={{
                                            display: "inline-flex",
                                            flexDirection: "row",
                                            alignItems: "center",
                                        }}
                                        SVGstyle={{
                                            display: "inline-block",
                                        }}
                                    />

                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default ReviewSlider;
