
import { Swiper, SwiperSlide } from "swiper/react";
import {
    Autoplay,
    Navigation,
    Pagination,
    FreeMode,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/free-mode";

import Course_Card from "./Course_Card";

const CourseSlider = ({ Courses = [] }) => {

    if (!Courses.length) {
        return (
            <p className="py-8 text-center text-richblack-300">
                No courses found.
            </p>
        );
    }

    return (
        <div className="relative w-full min-w-0 py-4">

            <Swiper
                modules={[Autoplay, Navigation, Pagination, FreeMode]}
                spaceBetween={16}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                freeMode={{ enabled: true, sticky: true }}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                loop={Courses.length > 3}
                breakpoints={{
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 24,
                    },
                    1280: {
                        slidesPerView: 3,
                        spaceBetween: 24,
                    },
                }}
                className="course-slider !overflow-hidden"
            >
                {Courses.map((course) => (
                    <SwiperSlide
                        key={course._id}
                        className="h-auto"
                    >
                        <Course_Card
                            course={course}
                            Height="h-[200px] sm:h-[220px]"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
};

export default CourseSlider;
