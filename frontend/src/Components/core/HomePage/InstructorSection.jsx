
import Instructor from "../../../assets/Images/Instructor.png";
import HighlightText from "./HighLightText.jsx";
import CTAButton from "../HomePage/Button";
import { FaArrowRight } from "react-icons/fa6";

const InstructorSection = () => {
    return (
        <div className="mt-14">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">

                {/* Image */}
                <div className="w-full lg:w-1/2">
                    <img
                        src={Instructor}
                        alt=""
                        className="w-full max-w-[550px] mx-auto shadow-white"
                    />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 flex flex-col gap-6 lg:gap-10">

                    <div className="text-3xl sm:text-4xl font-semibold w-full lg:w-[70%]">
                        Become an
                        <HighlightText text={"Instructor"} />
                    </div>

                    <p className="font-medium text-[16px] w-full lg:w-[80%] text-richblack-300">
                        Instructor from around the world teach millions of students on StudyNotion. we provide the
                        tools and skills to teach what you love.
                    </p>

                    <div className="w-fit">
                        <CTAButton active={true} linkto={"/signup"}>
                            <div className="flex flex-row gap-2 items-center">
                                Start Learning Today
                                <FaArrowRight />
                            </div>
                        </CTAButton>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default InstructorSection;
