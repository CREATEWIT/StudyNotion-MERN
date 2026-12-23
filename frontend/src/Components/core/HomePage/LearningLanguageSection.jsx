
import CTAButton from "../HomePage/Button";
import HighlightText from "./HighLightText.jsx";

import know_your_progress from "../../../assets/Images/Know_your_progress.png";
import compare_with_others from "../../../assets/Images/Compare_with_others.png";
import plan_your_lessons from "../../../assets/Images/Plan_your_lessons.png";

const LearningLanguageSection = () => {
    return (
        <section className="mb-16 mt-20 w-full sm:mb-24 sm:mt-24 md:mb-32 md:mt-[130px]">

            <div className="flex w-full flex-col items-center gap-5">

                {/* Heading */}
                <div className="w-full text-center text-3xl font-semibold leading-tight sm:text-4xl">
                    Your Swiss Knife for
                    <HighlightText text={"learning any language"} />
                </div>

                {/* Description */}
                <div className="mx-auto w-full max-w-2xl text-center text-sm font-medium leading-7 text-richblack-600 sm:text-base">
                    Using spin making learning multiple languages easy. with 20+ languages realistic voice-over,
                    progress tracking, custom schedule and more.
                </div>

                {/* Images */}
                <div className="mt-5 grid w-full grid-cols-1 items-center justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0">

                    <img
                        src={know_your_progress}
                        alt="Know your progress"
                        className="h-auto w-full max-w-[280px] object-contain lg:-mr-10 lg:max-w-none"
                    />

                    <img
                        src={compare_with_others}
                        alt="Compare with others"
                        className="h-auto w-full max-w-[280px] object-contain lg:max-w-none"
                    />

                    <img
                        src={plan_your_lessons}
                        alt="Plan your lessons"
                        className="h-auto w-full max-w-[280px] object-contain lg:-ml-10 lg:max-w-none"
                    />

                </div>

                {/* Button */}
                <div className="mt-4">
                    <CTAButton active={true} linkto={"/signup"}>
                        <div>
                            Learn More
                        </div>
                    </CTAButton>
                </div>

            </div>
        </section>
    );
};

export default LearningLanguageSection;
