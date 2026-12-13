
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";

import { RxDropdownMenu } from "react-icons/rx";
import { MdModeEdit, MdDeleteForever } from "react-icons/md";
import { BiSolidDownArrow } from "react-icons/bi";
import { CiSquarePlus } from "react-icons/ci";

import { setCourse } from "../../../../../slices/courseSlice";

import SubSectionModal from "./SubSectionModal.jsx";
import ConfirmationModal from "../../../../common/ConfirmationModal.jsx";

import {
    deleteSection,
    deleteSubSection,
} from "../../../../../services/operations/courseDetailsAPI.js";

const NestedView = ({ handleChangeEditSectionName }) => {
    const { course } = useSelector((state) => state.course);
    const { token } = useSelector((state) => state.auth);

    const dispatch = useDispatch();

    const [addSubSection, setAddSubSection] = useState(null);
    const [viewSubSection, setViewSubSection] = useState(null);
    const [editSubSection, setEditSubSection] = useState(null);
    const [confirmationModal, setConfirmationModal] = useState(null);

    // Delete section
    const handleDeleteSection = async (sectionId) => {
        try {
            const result = await deleteSection(
                {
                    sectionId,
                    courseId: course._id,
                },
                token
            );

            console.log("DELETE SECTION RESULT:", result);

            if (result?.success) {
                const updatedCourse = {
                    ...course,
                    courseContent: course.courseContent.filter(
                        (section) => section._id !== sectionId
                    ),
                };

                dispatch(setCourse(updatedCourse));
            }
        } catch (error) {
            console.error("DELETE SECTION ERROR:", error);
        } finally {
            setConfirmationModal(null);
        }
    };

    // Delete subsection
    const handleDeleteSubSection = async (subSectionId, sectionId) => {
        try {
            const result = await deleteSubSection(
                { subSectionId, sectionId },
                token
            );

            console.log("DELETE SUBSECTION RESULT:", result);

            if (!result) return;

            // API returned the complete updated course
            if (result.courseContent) {
                dispatch(setCourse(result));
            }
            // API returned the updated section
            else if (result.section) {
                const updatedCourse = {
                    ...course,
                    courseContent: course.courseContent.map((section) =>
                        section._id === sectionId
                            ? result.section
                            : section
                    ),
                };

                dispatch(setCourse(updatedCourse));
            }
            // API returned success only: update local Redux state
            else {
                const updatedCourse = {
                    ...course,
                    courseContent: course.courseContent.map((section) =>
                        section._id === sectionId
                            ? {
                                  ...section,
                                  subSection: section.subSection.filter(
                                      (sub) => sub._id !== subSectionId
                                  ),
                              }
                            : section
                    ),
                };

                dispatch(setCourse(updatedCourse));
            }
        } catch (error) {
            console.error("DELETE SUBSECTION ERROR:", error);
        } finally {
            setConfirmationModal(null);
        }
    };

    return (
        <div>
            <div className="rounded-lg bg-richblack-700 p-6 px-8">
                {course?.courseContent?.map((section) => (
                    <details key={section._id} open>
                        <summary className="flex items-center justify-between gap-x-3 border-b-2">
                            <div className="flex items-center gap-x-3">
                                <RxDropdownMenu />
                                <p>{section?.sectionName}</p>
                            </div>

                            <div className="flex items-center gap-x-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        handleChangeEditSectionName(
                                            section._id,
                                            section.sectionName
                                        )
                                    }
                                >
                                    <MdModeEdit />
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setConfirmationModal({
                                            text1: "Delete This Section",
                                            text2: "All the lectures in this section will be deleted",
                                            btn1Text: "Delete",
                                            btn2Text: "Cancel",
                                            btn1Handler: () =>
                                                handleDeleteSection(section._id),
                                            btn2Handler: () =>
                                                setConfirmationModal(null),
                                        })
                                    }
                                >
                                    <MdDeleteForever />
                                </button>

                                <span>|</span>
                                <BiSolidDownArrow />
                            </div>
                        </summary>

                        <div>
                            {section.subSection?.map((data) => (
                                <div
                                    key={data._id}
                                    onClick={() => setViewSubSection(data)}
                                    className="flex items-center justify-between gap-x-3 border-b-2"
                                >
                                    <div className="flex items-center gap-x-3">
                                        <RxDropdownMenu />
                                        <p>{data.title}</p>
                                    </div>

                                    <div className="flex items-center gap-x-3">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();

                                                setEditSubSection({
                                                    ...data,
                                                    sectionId: section._id,
                                                });
                                            }}
                                        >
                                            <MdModeEdit />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();

                                                setConfirmationModal({
                                                    text1: "Delete this Sub Section",
                                                    text2: "Selected lecture will be deleted",
                                                    btn1Text: "Delete",
                                                    btn2Text: "Cancel",
                                                    btn1Handler: () =>
                                                        handleDeleteSubSection(
                                                            data._id,
                                                            section._id
                                                        ),
                                                    btn2Handler: () =>
                                                        setConfirmationModal(null),
                                                });
                                            }}
                                        >
                                            <MdDeleteForever />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={() =>
                                    setAddSubSection(section._id)
                                }
                                className="mt-4 flex items-center gap-x-2 text-yellow-50"
                            >
                                <CiSquarePlus />
                                <p>Add Lecture</p>
                            </button>
                        </div>
                    </details>
                ))}
            </div>

            {addSubSection ? (
                <SubSectionModal
                    modalData={addSubSection}
                    setModalData={setAddSubSection}
                    add={true}
                />
            ) : viewSubSection ? (
                <SubSectionModal
                    modalData={viewSubSection}
                    setModalData={setViewSubSection}
                    view={true}
                />
            ) : editSubSection ? (
                <SubSectionModal
                    modalData={editSubSection}
                    setModalData={setEditSubSection}
                    edit={true}
                />
            ) : null}

            {confirmationModal && (
                <ConfirmationModal modalData={confirmationModal} />
            )}
        </div>
    );
};

export default NestedView;
