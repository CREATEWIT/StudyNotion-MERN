
import CTAButton from "../HomePage/Button";
import { FaArrowRight } from "react-icons/fa6";
import { TypeAnimation } from "react-type-animation";

const CodeBlocks = ({
    position,
    heading,
    subheading,
    ctabtn1,
    ctabtn,
    codeblock,
    backgroundGradient,
    codeColor
}) => {
    return (
        <div
            className={`relative isolate my-12 flex w-full flex-col items-center justify-between gap-10 lg:my-20 lg:flex-row ${position || ""}`}
        >
            {/* Text Section */}
            <div className="flex w-full flex-col gap-6 lg:w-1/2">
                {heading}

                <div className="font-bold leading-7 text-richblack-300">
                    {subheading}
                </div>

                {/* Buttons */}
                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:gap-5 lg:gap-7">
                    <CTAButton
                        active={ctabtn1.active}
                        linkto={ctabtn1.linkto}
                    >
                        <div className="flex items-center justify-center gap-2">
                            {ctabtn1.btnText}
                            <FaArrowRight />
                        </div>
                    </CTAButton>

                    <CTAButton
                        active={ctabtn.active}
                        linkto={ctabtn.linkto}
                    >
                        <div className="flex items-center justify-center gap-2">
                            {ctabtn.btnText}
                            <FaArrowRight />
                        </div>
                    </CTAButton>
                </div>
            </div>

            {/* Code Animation Section */}
            <div
                className={`relative isolate h-fit w-full min-w-0 overflow-hidden rounded-xl border border-richblack-700 bg-richblack-800/70 py-4 shadow-lg shadow-blue-500/10 sm:py-5 lg:w-1/2 ${
                    backgroundGradient || ""
                }`}
            >
                {/* Background Glow */}
                <div className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-blue-500/20 blur-3xl" />

                <div className="flex w-full min-w-0">
                    {/* Line Numbers */}
                    <div className="flex w-10 shrink-0 flex-col items-center text-sm font-bold text-richblack-400 sm:w-12">
                        {Array.from({ length: 11 }, (_, index) => (
                            <p key={index} className="leading-6">
                                {index + 1}
                            </p>
                        ))}
                    </div>

                    {/* Animated Code */}
                    <div
                        className={`min-w-0 flex-1 overflow-hidden pr-3 font-mono text-xs font-bold leading-6 sm:text-sm md:text-base ${codeColor || ""}`}
                    >
                        <TypeAnimation
                            sequence={[codeblock, 2000, ""]}
                            repeat={Infinity}
                            cursor={true}
                            style={{
                                whiteSpace: "pre",
                                display: "block"
                            }}
                            omitDeletionAnimation={true}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodeBlocks;
