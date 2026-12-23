
import { useState } from "react";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import { FiMenu } from "react-icons/fi";

import Sidebar from "../Components/core/Dashboard/Sidebar.jsx";

const Dashboard = () => {
    const { loading: authLoading } = useSelector((state) => state.auth);
    const { loading: profileLoading } = useSelector((state) => state.profile);

    const [sidebarOpen, setSidebarOpen] = useState(false);

    if (profileLoading || authLoading) {
        return (
            <div className="mt-10">
                Loading...
            </div>
        );
    }

    return (
        <div className="relative flex min-h-[calc(100vh-3.5rem)] flex-col md:flex-row">

            {/* Mobile Menu Button */}
            <div className="border-b border-richblack-700 p-3 md:hidden">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="flex items-center gap-2 text-richblack-5"
                >
                    <FiMenu className="text-xl" />
                    <span>Dashboard Menu</span>
                </button>
            </div>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 top-14 z-40 bg-black/60 md:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    ${sidebarOpen ? "fixed" : "hidden"}
                    top-14 bottom-0 left-0 z-50
                    w-64 overflow-y-auto
                    bg-richblack-900
                    md:static md:block md:w-60 md:shrink-0
                `}
            >
                <Sidebar onClose={() => setSidebarOpen(false)} />
            </aside>

            {/* Main Content */}
            <main className="min-w-0 flex-1 md:h-[calc(100vh-3.5rem)] md:overflow-auto">
                <div className="mx-auto w-11/12 max-w-[1000px] py-6 sm:py-10">
                    <Outlet />
                </div>
            </main>

        </div>
    );
};

export default Dashboard;
