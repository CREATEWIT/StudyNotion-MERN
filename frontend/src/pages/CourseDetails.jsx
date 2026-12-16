
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import { buyCourse } from "../services/operations/studentFeaturesAPI.js";

const CourseDetails = () => {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Extract courseId from URL
    const { courseId } = useParams();

    console.log("COURSE ID:", courseId);

    const handleBuyCourse = () => {
        if (!token) {
            navigate("/login");
            return;
        }

        if (!courseId) {
            console.error("Course ID is missing");
            return;
        }

        buyCourse(
            token,
            [courseId],
            user,
            navigate,
            dispatch
        );
    };

    return (
        <div className="flex items-center">
            <button
                className="bg-yellow-50 p-6 mt-10"
                onClick={handleBuyCourse}
            >
                Buy Now
            </button>
        </div>
    );
};

export default CourseDetails;
