
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import IconBtn from "../../../common/IconBtn.jsx";
import { buyCourse } from "../../../../services/operations/studentFeaturesAPI.js";

const RenderTotalAmount = () => {
    const { total, cart } = useSelector((state) => state.cart);
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleBuyCourse = () => {
        if (!token) {
            navigate("/login");
            return;
        }

        if (!cart.length) {
            return;
        }

        const courses = cart.map((course) => course._id);

        buyCourse(token, courses, user, navigate, dispatch);
    };

    return (
        <div className="flex flex-col gap-5">

            <div>
                <p className="text-sm text-richblack-300">
                    Total price
                </p>

                <p className="mt-2 text-3xl font-bold text-yellow-50">
                    ₹{Number(total || 0).toLocaleString("en-IN")}
                </p>
            </div>

            <div className="border-t border-richblack-700 pt-4">
                <div className="flex justify-between text-sm text-richblack-300">
                    <span>Courses</span>
                    <span>{cart.length}</span>
                </div>

                <div className="mt-3 flex justify-between text-sm text-richblack-300">
                    <span>Platform fee</span>
                    <span>₹0</span>
                </div>
            </div>

            <div className="border-t border-richblack-700 pt-4">
                <div className="flex justify-between font-semibold text-richblack-5">
                    <span>Grand Total</span>
                    <span className="text-yellow-50">
                        ₹{Number(total || 0).toLocaleString("en-IN")}
                    </span>
                </div>
            </div>

            <IconBtn
                text="Proceed to Checkout"
                onclick={handleBuyCourse}
                customClasses="w-full justify-center"
            />

            <p className="text-center text-xs text-richblack-400">
                Secure checkout · Lifetime course access
            </p>
        </div>
    );
};

export default RenderTotalAmount;
