
import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Home from "./pages/Home.jsx";
import Navbar from "./Components/common/Navbar";
import OpenRoute from "./Components/core/Auth/OpenRoute";
import PrivateRoute from "./Components/core/Auth/PrivateRoute";

import Login from "./pages/Login";
import ForgetPassword from "./pages/ForgetPassword";
import Signup from "./pages/Signup";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./pages/VerifyEmail.jsx";

import Catalog from "./pages/Catalog.jsx";
import About from "./pages/About.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";

import Cart from "./Components/core/Dashboard/Cart";
import AddCourse from "./Components/core/Dashboard/AddCourse/index.jsx";
import MyCourses from "./Components/core/Dashboard/MyCourses.jsx";
import EditCourse from "./Components/core/Dashboard/EditCourse/index.jsx";
import MyProfile from "./Components/core/Dashboard/MyProfile";
import Dashboard from "./pages/Dashboard";
import Settings from "./Components/core/Dashboard/Settings/index.jsx";
import EnrolledCourses from "./Components/core/Dashboard/EnrolledCourses.jsx";

import { ACCOUNT_TYPE } from "./utils/constants";

import { ViewCourseDetails } from "./pages/ViewCourseDetails";
import VideoDetails from "./Components/core/ViewCourse/VideoDetails";
import Error from "./pages/Error";

function App() {
    const { user } = useSelector((state) => state.profile);

    return (
        <div className="min-h-screen w-full bg-richblack-900 flex flex-col font-inter text-white">
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog/:catalogName" element={<Catalog />} />
                <Route path="/courses/:courseId" element={<CourseDetails />} />

                {/* Public Routes */}
                <Route
                    path="/signup"
                    element={
                        <OpenRoute>
                            <Signup />
                        </OpenRoute>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <OpenRoute>
                            <Login />
                        </OpenRoute>
                    }
                />

                <Route
                    path="/forget-password"
                    element={
                        <OpenRoute>
                            <ForgetPassword />
                        </OpenRoute>
                    }
                />

                <Route
                    path="/update-password/:id"
                    element={
                        <OpenRoute>
                            <UpdatePassword />
                        </OpenRoute>
                    }
                />

                <Route
                    path="/verify-email"
                    element={
                        <OpenRoute>
                            <VerifyEmail />
                        </OpenRoute>
                    }
                />

                <Route path="/about" element={<About />} />

                {/* Protected Dashboard Routes */}
                <Route
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                >
                    <Route
                        path="/dashboard/my-profile"
                        element={<MyProfile />}
                    />

                    <Route
                        path="/dashboard/setting"
                        element={<Settings />}
                    />

                    {user?.accountType === ACCOUNT_TYPE.STUDENT && (
                        <>
                            <Route
                                path="/dashboard/enrolled-courses"
                                element={<EnrolledCourses />}
                            />

                            <Route
                                path="/dashboard/cart"
                                element={<Cart />}
                            />
                        </>
                    )}

                    {user?.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
                        <>
                            <Route
                                path="/dashboard/add-course"
                                element={<AddCourse />}
                            />

                            <Route
                                path="/dashboard/my-courses"
                                element={<MyCourses />}
                            />

                            <Route
                                path="/dashboard/edit-course/:courseId"
                                element={<EditCourse />}
                            />
                        </>
                    )}
                </Route>

                {/* Student Course Player */}
                {user?.accountType === ACCOUNT_TYPE.STUDENT && (
                    <Route
                        path="/view-course/:courseId"
                        element={
                            <PrivateRoute>
                                <ViewCourseDetails />
                            </PrivateRoute>
                        }
                    >
                        <Route
                            path="section/:sectionId/sub-section/:subSectionId"
                            element={<VideoDetails />}
                        />
                    </Route>
                )}

                <Route path="*" element={<Error />} />
            </Routes>
        </div>
    );
}

export default App;
