
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { sidebarLinks } from "../../../data/dashboard-links";
import { logout } from "../../../services/operations/authAPI";

import SidebarLinks from "./SidebarLinks.jsx";
import ConfirmationModal from "../../common/ConfirmationModal.jsx";

import { GoSignOut } from "react-icons/go";
import { FiX } from "react-icons/fi";

const Sidebar = ({ onClose }) => {

    const { user, loading: profileLoading } = useSelector(
        (state) => state.profile
    );

    const { loading: authLoading } = useSelector(
        (state) => state.auth
    );

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [confirmationModal, setConfirmationModal] = useState(null);

    if (profileLoading || authLoading) {
        return <div className="mt-10">Loading...</div>;
    }

    return (
        <div className="flex min-h-full flex-col">

            {/* Mobile Close Button */}
            <div className="flex justify-end p-3 md:hidden">
                <button
                    onClick={onClose}
                    className="text-richblack-5"
                    aria-label="Close dashboard menu"
                >
                    <FiX className="text-2xl" />
                </button>
            </div>

            {/* Dashboard Links */}
            <div>
                {sidebarLinks.map((link) => {

                    if (
                        link.type &&
                        user?.accountType !== link.type
                    ) {
                        return null;
                    }

                    return (
                        <SidebarLinks
                            key={link.id}
                            link={link}
                            iconName={link.icon}
                        />
                    );
                })}
            </div>

            <div className="mx-auto mt-6 mb-6 h-[1px] w-10/12 bg-richblack-600" />

            {/* Settings and Logout */}
            <div className="flex flex-col">

                <SidebarLinks
                    link={{
                        name: "Setting",
                        path: "dashboard/setting"
                    }}
                    iconName="VscSettingsGear"
                />

                <button
                    onClick={() =>
                        setConfirmationModal({
                            text1: "Are You Sure?",
                            text2: "You will be logged out of your Account",
                            btn1Text: "Logout",
                            btn2Text: "Cancel",

                            btn1Handler: () =>
                                dispatch(logout(navigate)),

                            btn2Handler: () =>
                                setConfirmationModal(null)
                        })
                    }
                    className="text-sm font-medium text-richblack-300"
                >
                    <div className="flex items-center gap-x-2">
                        <GoSignOut className="text-lg" />
                        <span>Logout</span>
                    </div>
                </button>

            </div>

            {confirmationModal && (
                <ConfirmationModal
                    modalData={confirmationModal}
                />
            )}

        </div>
    );
};

export default Sidebar;
