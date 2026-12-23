
import Logo1 from "../../../assets/TimeLineLogo/Logo1.svg";
import Logo2 from "../../../assets/TimeLineLogo/Logo2.svg";
import Logo3 from "../../../assets/TimeLineLogo/Logo3.svg";
import Logo4 from "../../../assets/TimeLineLogo/Logo4.svg";
import timelineImage from "../../../assets/Images/TimelineImage.png";

const timeline = [
    {
        Logo: Logo1,
        heading: "Leadership",
        Description: "Fully committed  to the success company."
    },
    {
        Logo: Logo2,
        heading: "Responsibility",
        Description: "Students will always our top priority"
    },
    {
        Logo: Logo3,
        heading: "Flexibility",
        Description: "The ability to switch is an important skills"
    },
    {
        Logo: Logo4,
        heading: "Solve the problem",
        Description: "Code you way a solution"
    },
];

const TimelineSection = () => {
    return (
        <div className="w-full">
            <div className="mx-auto flex w-full max-w-maxContent flex-col items-center justify-between gap-12 lg:flex-row lg:gap-10">

                {/* Timeline Content */}
                <div className="flex w-full flex-col gap-6 lg:w-[45%]">
                    {timeline.map((element, index) => {
                        return (
                            <div
                                className="flex items-start gap-4 sm:gap-6"
                                key={index}
                            >
                                {/* Logo */}
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white p-2 sm:h-[50px] sm:w-[50px]">
                                    <img
                                        src={element.Logo}
                                        alt={element.heading}
                                        className="h-full w-full object-contain"
                                    />
                                </div>

                                {/* Text */}
                                <div className="min-w-0 flex-1">
                                    <h2 className="text-base font-semibold sm:text-lg">
                                        {element.heading}
                                    </h2>

                                    <p className="text-sm leading-6 sm:text-base">
                                        {element.Description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Timeline Image */}
                <div className="relative w-full lg:w-[50%]">
                    <img
                        src={timelineImage}
                        alt="Timeline learning experience"
                        className="h-auto w-full rounded-lg object-cover shadow-lg shadow-blue-200/20"
                    />

                    {/* Statistics Card */}
                    <div className="absolute -bottom-8 left-1/2 flex w-[95%] max-w-[440px] -translate-x-1/2 items-stretch bg-caribbeangreen-700 py-4 text-white sm:py-6">

                        <div className="flex flex-1 items-center justify-center gap-2 border-r border-caribbeangreen-300 px-2 sm:gap-4 sm:px-5">
                            <p className="text-2xl font-bold sm:text-3xl">
                                10
                            </p>

                            <p className="text-center text-[10px] text-caribbeangreen-300 sm:text-xs">
                                Years of Experience
                            </p>
                        </div>

                        <div className="flex flex-1 items-center justify-center gap-2 px-2 sm:gap-4 sm:px-5">
                            <p className="text-2xl font-bold sm:text-3xl">
                                250
                            </p>

                            <p className="text-center text-[10px] text-caribbeangreen-300 sm:text-xs">
                                Type of courses
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default TimelineSection;
