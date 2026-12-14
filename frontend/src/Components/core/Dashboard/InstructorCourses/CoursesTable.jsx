
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Table,
    Thead,
    Tr,
    Th,
    Tbody,
    Td,
} from "react-super-responsive-table";

import { COURSE_STATUS } from "../../../../utils/constants";
import ConfirmationModal from "../../../common/ConfirmationModal";

import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

import {
    deleteCourse,
    fetchInstructorCourses,
} from "../../../../services/operations/courseDetailsAPI";

import { setCourse } from "../../../../slices/courseSlice.js";
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';

const CoursesTable = ({ courses, setCourses }) => {
    const dispatch = useDispatch();
     const navigate = useNavigate();
    const { token } = useSelector((state) => state.auth);

    const [loading, setLoading] = useState(false);
    const [confirmationModal, setConfirmationModal] = useState(null);

    const handleCourseDelete = async (courseId) => {
        try {
            setLoading(true);

            const deleteResult = await deleteCourse(
                { courseId },
                token
            );
            console.log("after delete ", deleteResult)

            // Refresh instructor courses after deletion
            const result = await fetchInstructorCourses(token);

            if (result) {
                setCourses(result);
                dispatch(setCourse(result));
            }

        } catch (error) {
            console.error("DELETE COURSE ERROR:", error);
        } finally {
            setConfirmationModal(null);
            setLoading(false);
        }
    };

    return (
        <div className="overflow-x-auto">

            <Table>
                <Thead>
                    <Tr className="flex gap-x-10 border-richblack-800 p-8">
                        <Th>Course</Th>
                        <Th>Duration</Th>
                        <Th>Price</Th>
                        <Th>Status</Th>
                        <Th>Actions</Th>
                    </Tr>
                </Thead>

                <Tbody>
                    {courses?.length === 0 ? (
                        <Tr>
                            <Td colSpan={5}>
                                No Course Found
                            </Td>
                        </Tr>
                    ) : (
                        courses?.map((course) => (
                            <Tr key={course._id}>

                                <Td className="flex gap-x-4 p-4">
                                    <img
                                        src={course?.thumbnail}
                                        alt={course?.courseName}
                                        className="h-[100px] w-[150px] rounded-lg object-cover"
                                    />

                                    <div className="flex flex-col gap-2">
                                        <p className="font-semibold">
                                            {course.courseName}
                                        </p>

                                        <p className="text-sm text-richblack-300">
                                            {course.courseDetails}
                                        </p>

                                        <p className="text-xs text-richblack-400">
                                            Created:{" "}
                                            {course.createdAt
                                                ? new Date(course.createdAt).toLocaleDateString()
                                                : "N/A"}
                                        </p>
                                    </div>
                                </Td>
                                
                                <Td>2hr 30min</Td>

                                <Td>₹{course.price}</Td>

                                <Td >
                                    {course.status === COURSE_STATUS.DRAFT ? (
                                        <span className="text-pink-200">
                                            DRAFT
                                        </span>
                                    ) : (
                                        <span className="text-yellow-200">
                                            PUBLISHED
                                        </span>
                                    )}
                                </Td>

                                <Td className="">
                                    <div className="flex items-center gap-3">

                                        <button
                                            type="button"
                                            disabled={loading}
                                            className="flex items-center gap-1 mr-[19px]"
                                            onClick={()=>{
                                                navigate(`/dashboard/edit-course/${course._id}`)
                                            }}
                                        >
                                            <FaEdit />
                                            EDIT
                                        </button>

                                        <button
                                            type="button"
                                            disabled={loading}
                                            onClick={() => {
                                                setConfirmationModal({
                                                    text1: "Do you want to delete this course?",
                                                    text2: "All data related to this course will be deleted.",
                                                    btn1Text: "Delete",
                                                    btn2Text: "Cancel",

                                                    btn1Handler: () =>
                                                        handleCourseDelete(course._id),

                                                    btn2Handler: () =>
                                                        setConfirmationModal(null),
                                                });
                                            }}
                                        >
                                            <MdDeleteForever />
                                        </button>

                                    </div>
                                </Td>

                            </Tr>
                        ))
                    )}
                </Tbody>
            </Table>

            {confirmationModal && (
                <ConfirmationModal
                    modalData={confirmationModal}
                />
            )}

        </div>
    );
};

export default CoursesTable;
