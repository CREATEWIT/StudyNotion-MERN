
import { useEffect, useRef, useState } from "react";
import { FiUpload } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

import { updateDisplayPicture } from "../../../../services/operations/SettingsAPI";
import IconBtn from "../../../common/IconBtn.jsx";

export default function ChangeProfilePicture() {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);

    const dispatch = useDispatch();

    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [previewSource, setPreviewSource] = useState(null);

    const fileInputRef = useRef(null);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            setImageFile(file);
        }
    };

    const previewFile = (file) => {
        const reader = new FileReader();

        reader.readAsDataURL(file);

        reader.onloadend = () => {
            setPreviewSource(reader.result);
        };
    };

    const handleFileUpload = async () => {
        if (!imageFile || loading || !token) return;

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("displayPicture", imageFile);

            await dispatch(updateDisplayPicture(token, formData));

            setImageFile(null);
        } catch (error) {
            console.error("PROFILE IMAGE UPLOAD ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (imageFile) {
            previewFile(imageFile);
        }
    }, [imageFile]);

    return (
        <div className="flex w-full min-w-0 flex-col gap-5 rounded-md border border-richblack-700 bg-richblack-800 p-4 sm:p-6 lg:p-8 text-richblack-5">

            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                {/* Profile Image and Title */}
                <div className="flex min-w-0 items-center gap-4">

                    <img
                        src={previewSource || user?.image}
                        alt={`profile-${user?.firstName}`}
                        className="aspect-square h-16 w-16 shrink-0 rounded-full object-cover sm:h-[78px] sm:w-[78px]"
                    />

                    <div className="min-w-0 space-y-2">
                        <p className="font-medium">
                            Change Profile Picture
                        </p>

                        <p className="text-xs text-richblack-300">
                            PNG, JPG or GIF
                        </p>
                    </div>

                </div>

                {/* Upload Controls */}
                <div className="flex flex-wrap items-center gap-3 sm:justify-end">

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/png, image/gif, image/jpeg"
                    />

                    <button
                        type="button"
                        onClick={handleClick}
                        disabled={loading}
                        className="cursor-pointer rounded-md bg-richblack-700 px-5 py-2 font-semibold text-richblack-50 disabled:opacity-50"
                    >
                        Select
                    </button>

                    <IconBtn
                        type="button"
                        text={loading ? "Uploading..." : "Upload"}
                        onclick={handleFileUpload}
                        disabled={loading || !imageFile}
                    >
                        {!loading && (
                            <FiUpload className="text-lg text-richblack-900" />
                        )}
                    </IconBtn>

                </div>
            </div>
        </div>
    );
}
