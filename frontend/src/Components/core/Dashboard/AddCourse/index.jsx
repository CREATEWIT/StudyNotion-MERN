
import RenderSteps from "./RenderSteps.jsx";

const AddCourse = () => {
  return (
    <div className="min-h-screen w-full bg-richblack-900 px-4 py-10">

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <h1 className="mb-10 text-3xl font-semibold text-richblack-5">
          Add Course
        </h1>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_1fr]">

          {/* Left: Steps and Forms */}
          <div className="w-full min-w-0">

            <RenderSteps />

          </div>

          {/* Right: Course Upload Tips */}
          <div className="hidden rounded-lg border border-richblack-700 bg-richblack-800 p-6 lg:block">

            <h2 className="mb-6 text-lg font-semibold text-richblack-5">
              <span className="mr-2 text-yellow-50">⚡</span>
              Course Upload Tips
            </h2>

            <ul className="space-y-4 text-sm leading-relaxed text-richblack-200">

              <li>
                • Set the Course Price option or make it free.
              </li>

              <li>
                • Standard size for the course thumbnail is 1024 × 576.
              </li>

              <li>
                • Video section controls the course overview video.
              </li>

              <li>
                • Course Builder is where you create and organize a course.
              </li>

              <li>
                • Add topics in the Course Builder section to create lessons, quizzes, and assignments.
              </li>

              <li>
                • Information from the Additional Data section appears on the course single page.
              </li>

              <li>
                • Make announcements to notify students.
              </li>

              <li>
                • Notes to all enrolled students at once.
              </li>

            </ul>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AddCourse;
