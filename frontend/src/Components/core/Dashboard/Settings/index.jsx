
import ChangeProfilePicture from "./ChangeProfilePicture.jsx";
import EditProfile from "./EditProfile.jsx";
import DeleteAccount from "./DeleteAccount.jsx";
import UpdatePassword from "./UpdatePassword.jsx";

const Settings = () => {
    return (
        <div className="w-full min-w-0">

            <h1 className="mb-6 sm:mb-10 text-2xl sm:text-3xl font-medium text-richblack-5">
                Edit Profile
            </h1>

            {/* Change Profile Picture */}
            <ChangeProfilePicture />

            {/* Edit Profile Information */}
            <EditProfile />

            {/* Update Password */}
            <UpdatePassword />

            {/* Delete Account */}
            <DeleteAccount />

        </div>
    );
};

export default Settings;
