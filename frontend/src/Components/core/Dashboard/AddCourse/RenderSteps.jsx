
import { useSelector } from "react-redux";
import { FaCheck } from "react-icons/fa";
import PublishCourse from "./PublishCourse/publishCourse.jsx"
import CourseInformationForm from "./CourseInformation/CourseInformationForm.jsx";
import CourseBuilderForm from "./CourseBuilder/CourseBuilderForm.jsx";
// import PublishCourse from "./PublishCourse/PublishCourse.jsx";

const RenderSteps = () => {
  const { step } = useSelector((state) => state.course);

  const steps = [
    { id: 1, title: "Course Information" },
    { id: 2, title: "Course Builder" },
    { id: 3, title: "Publish" },
  ];

  return (
    <div className="w-full">

      {/* Step Progress Indicator */}
      <div className="mb-10 flex w-full items-center justify-between">

        {steps.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-center ${
              index !== steps.length - 1 ? "flex-1" : ""
            }`}
          >

            {/* Step Circle and Label */}
            <div className="flex flex-col items-center gap-2">

              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-semibold transition-all ${
                  step > item.id
                    ? "border-yellow-50 bg-yellow-50 text-richblack-900"
                    : step === item.id
                    ? "border-yellow-50 bg-yellow-900 text-yellow-50"
                    : "border-richblack-600 bg-richblack-800 text-richblack-300"
                }`}
              >
                {step > item.id ? <FaCheck /> : item.id}
              </div>

              <p
                className={`whitespace-nowrap text-xs sm:text-sm ${
                  step === item.id
                    ? "font-semibold text-yellow-50"
                    : step > item.id
                    ? "text-yellow-50"
                    : "text-richblack-400"
                }`}
              >
                {item.title}
              </p>

            </div>

            {/* Dashed Connector */}
            {index !== steps.length - 1 && (
              <div className="mx-3 mb-6 h-[2px] flex-1 border-t-2 border-dashed border-richblack-600" />
            )}

          </div>
        ))}

      </div>

      {/* Render Current Step */}
      <div className="w-full">

        {step === 1 && <CourseInformationForm />}

        {step === 2 && <CourseBuilderForm />}

        {step === 3 && <PublishCourse />}

      </div>

    </div>
  );
};

export default RenderSteps;
