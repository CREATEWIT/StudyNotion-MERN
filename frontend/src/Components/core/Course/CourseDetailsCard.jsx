
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import copy from "copy-to-clipboard";
import { toast } from "react-hot-toast";
import { ACCOUNT_TYPE } from "../../../utils/constants.js";
import { addToCart } from "../../../slices/cartSlice.js";

const CourseDetailsCard = ({
    course,
    setConfirmationModal,
    handleBuyCourse
}) => {
    const { user } = useSelector((state) => state.profile);
    const { token } = useSelector((state) => state.auth);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Check whether the current user is an instructor
    const isInstructor = user?.accountType === ACCOUNT_TYPE.INSTRUCTOR;

    // Check whether the current user is enrolled in this course
    const isEnrolled = Boolean(
        user && course?.studentEnrolled?.includes(user._id)
    );

    // Add course to cart
    const handleAddToCart = () => {
        if (isInstructor) {
            toast.error("You are an Instructor, you can't buy a course");
            return;
        }

        if (!token) {
            setConfirmationModal({
                text1: "You are not logged in",
                text2: "Please login to add to cart",
                btn1Text: "Login",
                btn2Text: "Cancel",
                btn1Handler: () => navigate("/login"),
                btn2Handler: () => setConfirmationModal(null),
            });
            return;
        }

        dispatch(addToCart(course));
    };

    // Share course link
    const handleShare = () => {
        copy(window.location.href);
        toast.success("Link Copied to Clipboard");
    };

    // Handle Buy Now
    const handleBuyNow = () => {
        if (isInstructor) {
            toast.error("Instructors cannot purchase courses");
            return;
        }

        handleBuyCourse();
    };

    const {
        thumbnail: thumbnailImage,
        price: currentPrice
    } = course;

    return (
        <div>
            <img
                src={thumbnailImage}
                alt="thumbnail image"
                className="max-h-[300px] min-h-[180px] w-[400px] rounded-xl"
            />

            <div>
                Rs. {currentPrice}
            </div>

            <div className="flex flex-col gap-y-6">

                {/* Buy Now / Go to Course */}
                <button
                    className="bg-yellow-50 text-richblack-900 w-fit"
                    onClick={
                        isEnrolled
                            ? () => navigate("/dashboard/enrolled-course")
                            : handleBuyNow
                    }
                >
                    {isEnrolled ? "Go to Course" : "Buy Now"}
                </button>

                {/* Add to Cart */}
                {!isEnrolled && (
                    <button
                        onClick={handleAddToCart}
                        className="bg-yellow-50 w-fit text-richblack-900"
                    >
                        Add to Cart
                    </button>
                )}

            </div>

            <div>
                <p>30-Day Money back Guarantee</p>
                <p>This Course Includes:</p>

                <div className="flex flex-col gap-y-3">
                    {course?.instructions?.map((item, index) => (
                        <p key={index} className="flex gap-2">
                            <span>{item}</span>
                        </p>
                    ))}
                </div>
            </div>

            {/* Share Course */}
            <div>
                <button
                    className="mx-auto flex items-center gap-2 p-6 text-yellow-50"
                    onClick={handleShare}
                >
                    Share
                </button>
            </div>
        </div>
    );
};

export default CourseDetailsCard;
