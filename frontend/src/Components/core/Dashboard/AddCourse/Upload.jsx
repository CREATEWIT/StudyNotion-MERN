
import { useState, useRef, useEffect } from "react";
import { FiUploadCloud, FiX } from "react-icons/fi";

const Upload = ({
    name,
    label,
    register,
    setValue,
    errors,
    editData,
    viewData,
    video = false,
}) => {
    const [selectedPreview, setSelectedPreview] = useState(null);
    const [removed, setRemoved] = useState(false);

    const objectUrlRef = useRef(null);
    const inputRef = useRef(null);

    const preview =
        selectedPreview ||
        (removed ? "" : viewData || editData) ||
        "";

    useEffect(() => {
        return () => {
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current);
            }
        };
    }, []);

    // Handle file selection
    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = video
            ? ["video/mp4", "video/webm", "video/quicktime"]
            : ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            event.target.value = "";

            setValue(name, null, {
                shouldValidate: true,
                shouldDirty: true,
            });

            alert(
                video
                    ? "Please upload MP4, WEBM or MOV video."
                    : "Please upload JPG, PNG or WEBP image."
            );

            return;
        }

        // Cleanup previous preview
        if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
        }

        const previewUrl = URL.createObjectURL(file);

        objectUrlRef.current = previewUrl;

        setSelectedPreview(previewUrl);
        setRemoved(false);

        // IMPORTANT:
        // Images are stored as arrays.
        // Videos are stored as File objects.
        setValue(name, video ? file : [file], {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // Remove selected file
    const handleRemove = () => {
        if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
            objectUrlRef.current = null;
        }

        setSelectedPreview(null);
        setRemoved(true);

        setValue(name, null, {
            shouldValidate: true,
            shouldDirty: true,
        });

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    const registeredField = register(name);

    return (
        <div className="flex flex-col gap-3">

            <label
                htmlFor={name}
                className="text-sm text-richblack-5"
            >
                {label}
            </label>

            {/* Preview */}
            {preview ? (
                <div className="relative w-full max-w-md">

                    {video ? (
                        <video
                            src={preview}
                            controls
                            className="h-52 w-full rounded-lg bg-richblack-900 object-contain"
                        />
                    ) : (
                        <img
                            src={preview}
                            alt="File preview"
                            className="h-52 w-full rounded-lg object-cover"
                        />
                    )}

                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute right-2 top-2 rounded-full bg-richblack-900 p-2 text-white hover:bg-pink-700"
                    >
                        <FiX size={18} />
                    </button>

                </div>
            ) : (
                <label
                    htmlFor={name}
                    className="flex h-52 w-full max-w-md cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-richblack-500 bg-richblack-700 transition hover:bg-richblack-600"
                >
                    <FiUploadCloud className="text-4xl text-yellow-50" />

                    <p className="text-richblack-5">
                        Click to upload {video ? "lecture video" : "thumbnail"}
                    </p>

                    <p className="text-sm text-richblack-300">
                        {video
                            ? "MP4, WEBM or MOV"
                            : "PNG, JPG or WEBP"}
                    </p>
                </label>
            )}

            {/* File Input */}
            <input
                id={name}
                type="file"
                accept={
                    video
                        ? "video/mp4,video/webm,video/quicktime"
                        : "image/png,image/jpeg,image/webp"
                }
                className="hidden"
                name={registeredField.name}
                ref={(element) => {
                    registeredField.ref(element);
                    inputRef.current = element;
                }}
                onBlur={registeredField.onBlur}
                onChange={(event) => {
                    registeredField.onChange(event);
                    handleFileChange(event);
                }}
            />

            {/* Validation */}
            {errors?.[name] && (
                <p className="text-sm text-pink-200">
                    {errors[name].message || `${label} is required`}
                </p>
            )}

        </div>
    );
};

export default Upload;
