
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiEdit2 } from "react-icons/fi";

const MyProfile = () => {
    const { user } = useSelector((state) => state.profile);
    const navigate = useNavigate();

    const additionalDetails = user?.additionalDetails || {};

    const formatDate = (date) => {
        if (!date) return "Add Date Of Birth";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return "Add Date Of Birth";
        }

        return parsedDate.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    };

    const EditButton = () => (
        <button
            type="button"
            onClick={() => navigate("/dashboard/setting")}
            className="flex shrink-0 items-center gap-2 rounded-md bg-yellow-50 px-5 py-2 font-semibold text-richblack-900 transition-all hover:bg-yellow-100"
        >
            Edit
            <FiEdit2 />
        </button>
    );

    const DetailItem = ({ label, value }) => (
        <div className="flex min-w-0 flex-col gap-2">
            <p className="text-sm text-richblack-400">
                {label}
            </p>

            <p className="break-words font-medium text-richblack-5">
                {value || `Add ${label}`}
            </p>
        </div>
    );

    return (
        <div className="flex w-full flex-col gap-8 text-richblack-5">

            {/* Page Heading */}
            <h1 className="text-3xl font-semibold">
                My Profile
            </h1>

            {/* Profile Information */}
            <div className="flex w-full flex-col items-start justify-between gap-6 rounded-lg border border-richblack-700 bg-richblack-800 p-6 sm:flex-row sm:items-center sm:p-8">

                <div className="flex min-w-0 items-center gap-5">

                    {user?.image ? (
                        <img
                            src={user.image}
                            alt="Profile"
                            className="h-20 w-20 shrink-0 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-yellow-50 text-2xl font-semibold text-richblack-900">
                            {user?.firstName?.[0] || "U"}
                        </div>
                    )}

                    <div className="min-w-0">
                        <p className="break-words text-xl font-semibold">
                            {user?.firstName} {user?.lastName}
                        </p>

                        <p className="mt-1 break-all text-sm text-richblack-300">
                            {user?.email}
                        </p>
                    </div>

                </div>

                <EditButton />

            </div>

            {/* About Section */}
            <div className="w-full rounded-lg border border-richblack-700 bg-richblack-800 p-6 sm:p-8">

                <div className="mb-6 flex items-center justify-between gap-4">

                    <h2 className="text-lg font-semibold">
                        About
                    </h2>

                    <EditButton />

                </div>

                <p className="whitespace-pre-wrap text-sm leading-6 text-richblack-300">
                    {additionalDetails.about ||
                        "Write Something About Yourself"}
                </p>

            </div>

            {/* Personal Details */}
            <div className="w-full rounded-lg border border-richblack-700 bg-richblack-800 p-6 sm:p-8">

                <div className="mb-8 flex items-center justify-between gap-4">

                    <h2 className="text-lg font-semibold">
                        Personal Details
                    </h2>

                    <EditButton />

                </div>

                <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">

                    <DetailItem
                        label="First Name"
                        value={user?.firstName}
                    />

                    <DetailItem
                        label="Last Name"
                        value={user?.lastName}
                    />

                    <DetailItem
                        label="Email"
                        value={user?.email}
                    />

                    <DetailItem
                        label="Phone Number"
                        value={additionalDetails.contactNumber}
                    />

                    <DetailItem
                        label="Gender"
                        value={additionalDetails.gender}
                    />

                    <DetailItem
                        label="Date Of Birth"
                        value={formatDate(additionalDetails.dateOfBirth)}
                    />

                </div>

            </div>

        </div>
    );
};

export default MyProfile;
