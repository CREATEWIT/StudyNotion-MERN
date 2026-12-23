
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

import HighLightText from "../Components/core/HomePage/HighLightText";
import CTAButton from "../Components/core/HomePage/Button";
import Banner from "../assets/Images/banner.mp4";

import TimelineSection from "../Components/core/HomePage/TimelineSection";
import LearningLanguageSection from "../Components/core/HomePage/LearningLanguageSection";
import CodeBlocks from "../Components/core/HomePage/CodeBlocks";
import InstructorSection from "../Components/core/HomePage/InstructorSection";
import ExploreMore from "../Components/core/HomePage/ExploreMore";
import ReviewSlider from "../Components/common/ReviewSlider.jsx";
import Footer from "../Components/common/Footer.jsx";

const Home = () => {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-richblack-900 text-white">

            {/* Background glow */}
            <div className="pointer-events-none absolute left-1/4 top-40 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[120px]" />

            {/* Section 1: Hero */}
            <section className="relative mx-auto flex w-11/12 max-w-maxContent flex-col items-center">

                {/* Become an Instructor */}
                <Link to="/signup" className="mt-10 sm:mt-14 md:mt-16">
                    <div className="group mx-auto w-fit rounded-full bg-richblack-800 p-1 font-bold text-richblack-200 transition-all duration-200 hover:scale-95">
                        <div className="flex items-center gap-2 rounded-full px-5 py-2 transition-all duration-200 group-hover:bg-richblack-900 sm:px-8 md:px-10">
                            <p className="text-sm sm:text-base">
                                Become an Instructor
                            </p>
                            <FaArrowRight className="shrink-0" />
                        </div>
                    </div>
                </Link>

                {/* Hero Heading */}
                <h1 className="mt-7 w-full text-center text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
                    Empower Your Future With{" "}
                    <HighLightText text={"Coding Skills"} />
                </h1>

                {/* Hero Description */}
                <p className="mt-4 w-full max-w-3xl px-1 text-center text-sm font-bold leading-7 text-richblack-300 sm:text-base md:text-md">
                    With our online coding course, you can learn at your own peace, from anywhere in the world and access to get a wealth of resources,
                    including hands on project, quizzes, and personalized feedback from instructor.
                </p>

                {/* Hero Buttons */}
                <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-5 md:gap-7">
                    <div className="w-full sm:w-auto">
                        <CTAButton active={true} linkto={"/signup"}>
                            Learn More
                        </CTAButton>
                    </div>

                    <div className="w-full sm:w-auto">
                        <CTAButton active={false} linkto={"/login"}>
                            Book a Demo
                        </CTAButton>
                    </div>
                </div>

                {/* Hero Video */}
                <div className="mb-10 mt-7 w-full overflow-hidden rounded-lg shadow-lg shadow-blue-200/20 sm:mb-14 md:mb-16">
                    <video
                        className="h-auto w-full object-cover"
                        muted
                        loop
                        autoPlay
                        playsInline
                        preload="metadata"
                    >
                        <source src={Banner} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>

                {/* Code Section 1 */}
                <div className="w-full">
                    <CodeBlocks
                        position={"lg:flex-row"}
                        heading={
                            <div className="text-3xl font-semibold leading-tight sm:text-4xl">
                                Unlock Your
                                <HighLightText text={"coding potential"} />
                                with our online course
                            </div>
                        }
                        subheading={
                            "Our course are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."
                        }
                        ctabtn1={{
                            btnText: "try it yourself",
                            linkto: "/signup",
                            active: true
                        }}
                        ctabtn={{
                            btnText: "learn more",
                            linkto: "/login",
                            active: false
                        }}
                        codeblock={`<DOCTYPE html>\n<html>\n<head><title>Example</title>
                <link rel = "stylesheet" href="styles.css">\n</head>\n<body>\n<h1><a href ="/">Header</a>\n</h1>\n<nav><a href ="one">One</a>\n<a href = "two">Two</a>\n</nav></body></html></DOCTYPE>`}
                        codeColor={"text-yellow-25"}
                    />
                </div>

                {/* Code Section 2 */}
                <div className="mt-12 w-full sm:mt-16">
                    <CodeBlocks
                        position={"lg:flex-row-reverse"}
                        heading={
                            <div className="text-3xl font-semibold leading-tight sm:text-4xl">
                                Start
                                <HighLightText text={"coding in seconds"} />
                            </div>
                        }
                        subheading={
                            "Go ahead, give it a try. Our hands-on learning environment is designed to help you learn by doing, with interactive projects, real-world coding challenges, and practical experience"
                        }
                        ctabtn1={{
                            btnText: "Continue Lession",
                            linkto: "/signup",
                            active: true
                        }}
                        ctabtn={{
                            btnText: "learn more",
                            linkto: "/login",
                            active: false
                        }}
                        codeblock={`<DOCTYPE html>\n<html>\n<head><title>Example</title>
                <link rel = "stylesheet" href="styles.css">\n</head>\n<body>\n<h1><a href ="/">Header</a>\n</h1>\n<nav><a href ="one">One</a>\n<a href = "two">Two</a>\n</nav></body></html></DOCTYPE>`}
                        codeColor={"text-yellow-25"}
                    />
                </div>

                {/* Explore More */}
                <div className="mt-10 w-full sm:mt-14">
                    <ExploreMore />
                </div>
            </section>

            {/* Section 2 */}
            <section className="bg-pure-greys-5 text-richblack-700">

                {/* Catalog Banner */}
                <div className="homepage_bg flex min-h-[250px] items-end justify-center py-8 sm:min-h-[280px] md:min-h-[310px]">
                    <div className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-center gap-5">

                        <div className="flex w-full flex-col items-center justify-center gap-3 text-white sm:flex-row sm:gap-5 md:gap-7">
                            <CTAButton active={true} linkto={"/signup"}>
                                <div className="flex items-center justify-center gap-3">
                                    Explore Full Catalog
                                    <FaArrowRight />
                                </div>
                            </CTAButton>

                            <CTAButton active={false} linkto={"/signup"}>
                                <div>
                                    Learn More
                                </div>
                            </CTAButton>
                        </div>

                    </div>
                </div>

                {/* Skills Section */}
                <div className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-7 py-12 sm:py-16 md:py-20">

                    <div className="mb-6 mt-4 flex w-full flex-col gap-6 md:mb-10 md:mt-8 md:flex-row md:items-start md:gap-10">

                        <div className="w-full text-3xl font-semibold leading-tight sm:text-4xl md:w-[45%]">
                            Get the Skills you need for a
                            <HighLightText text={"Job that is in demand "} />
                        </div>

                        <div className="flex w-full flex-col items-start gap-6 md:w-[40%] md:gap-10">
                            <div className="text-sm leading-7 sm:text-base">
                                The modern LearnMeet is the dictate its own terms. Todays, to be a competitive
                                specialist require more then professional skills.
                            </div>

                            <CTAButton active={true} linkto={"/signup"}>
                                <div>
                                    Learn More
                                </div>
                            </CTAButton>
                        </div>
                    </div>

                    <div className="w-full">
                        <TimelineSection />
                    </div>

                    <div className="w-full">
                        <LearningLanguageSection />
                    </div>
                </div>
            </section>

            {/* Section 3 */}
            <section className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-8 bg-richblack-900 py-10 text-white sm:py-14">

                <div className="w-full">
                    <InstructorSection />
                </div>

                <div className="mt-6 w-full text-center text-3xl font-semibold sm:mt-10 sm:text-4xl">
                    <ReviewSlider />
                </div>
            </section>

            {/* Section 4: Footer */}
            <Footer />

        </div>
    );
};

export default Home;
