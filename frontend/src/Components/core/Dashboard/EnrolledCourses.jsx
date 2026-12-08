    import { useSelector } from "react-redux";
    import { useState, useEffect } from "react";
    import { getUserEnrolledCourses } from "../../../services/operations/profileAPI.js";
    import ProgressBar from "@ramonak/react-progress-bar";

    const EnrolledCourses = () => {
    const { token } = useSelector((state) => state.auth);
    const [enrolledCourses, SetEnrolledCourses] = useState(null);

    const getEnrolledCourses = async () => {
        try {
        const response = await getUserEnrolledCourses(token);
        SetEnrolledCourses(response);
        } catch (error) {
        console.log("unable to fetch Enrolled Courses");
        }
    };

    useEffect(() => {
        getEnrolledCourses();
    }, []);

    return (
        <div>
        <div>Enrolled Courses</div>
        {!enrolledCourses ? (
            <div>Loading...</div>
        ) : !enrolledCourses.length ? (
            <p>You have not enrolled any Courses yet</p>
        ) : (
            <div>
            <div>
                <p>Course Name</p>
                <p>Duration</p>
                <p>Progress</p>
            </div>

            {/* Cards Start From There */}
            {enrolledCourses.map((course, index) => (
                <div key={course._id || index}>
                <div>
                    <img src={course.thumbnail} alt={course.courseName} />
                    <div>
                    <p>{course.courseName}</p>
                    <p>{course.courseDescription}</p>
                    </div>
                </div>
                <div>{course?.totalDuration || course?.totalDescription}</div>
                <div>
                    <p>Progress: {course.progressPercentage || 0}%</p>
                    <ProgressBar
                    completed={course.progressPercentage || 0}
                    height="8px"
                    isLabelVisible={false}
                    />
                </div>
                </div>
            ))}
            </div>
        )}
        </div>
    );
    };

    export default EnrolledCourses;
