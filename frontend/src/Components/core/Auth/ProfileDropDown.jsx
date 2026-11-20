
import { useRef, useState } from "react";
import { AiOutlineCaretDown } from "react-icons/ai";
import { VscDashboard, VscSignOut } from "react-icons/vsc";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import useOnClickOutside from "../../../hooks/useOnClickOutside";
import { logout } from "../../../services/operations/authAPI";

export default function ProfileDropDown() {
    const { user } = useSelector((state) => state.profile);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useOnClickOutside(ref, () => setOpen(false));

    if (!user) return null;

    return (
        <div className="relative" ref={ref}>

            {/* Profile Button */}
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-x-2"
            >
                <img
                    src={user?.image}
                    alt={`profile-${user?.firstName}`}
                    onError={(e) => {
                        e.currentTarget.src =
                            `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
                                user?.firstName || "User"
                            )}`;
                    }}
                    className="h-[30px] w-[30px] rounded-full object-cover"
                />

                <AiOutlineCaretDown className="text-sm text-richblack-100" />
            </button>

            {/* Dropdown Menu */}
            {open && (
                <div
                    className="absolute right-0 top-[120%] z-[1000]
                    min-w-[160px] overflow-hidden rounded-md
                    border border-richblack-700 bg-richblack-800 shadow-lg"
                >

                    {/* Dashboard */}
                    <Link
                        to="/dashboard/my-profile"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-x-2 px-4 py-3
                        text-sm text-richblack-100 hover:bg-richblack-700"
                    >
                        <VscDashboard className="text-lg" />
                        Dashboard
                    </Link>

                    {/* Logout */}
                    <button
                        type="button"
                        onClick={() => {
                            setOpen(false);
                            dispatch(logout(navigate));
                        }}
                        className="flex w-full items-center gap-x-2
                        px-4 py-3 text-sm text-richblack-100
                        hover:bg-richblack-700"
                    >
                        <VscSignOut className="text-lg" />
                        Logout
                    </button>

                </div>
            )}
        </div>
    );
}
