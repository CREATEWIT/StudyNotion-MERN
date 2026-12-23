
import { toast } from "react-hot-toast";

import { setUser } from "../../slices/profileSlice";
import { apiConnector } from "../apiConnector";
import { settingsEndpoints } from "../apis";
import { logout } from "./authAPI";

const {
  UPDATE_DISPLAY_PICTURE_API,
  UPDATE_PROFILE_API,
  CHANGE_PASSWORD_API,
  DELETE_PROFILE_API,
} = settingsEndpoints;

// Update Display Picture
export function updateDisplayPicture(token, formData) {
  return async (dispatch) => {
    const toastId = toast.loading("Uploading profile picture...");

    try {
      const response = await apiConnector(
        "PUT",
        UPDATE_DISPLAY_PICTURE_API,
        formData,
        {
          Authorization: `Bearer ${token}`,
        }
      );

      console.log("UPDATE_DISPLAY_PICTURE_API RESPONSE:", response.data);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(setUser(response.data.data));
      console.log("UPDATED USER:", response.data.data);

      toast.success("Display Picture Updated Successfully");

      return response.data;

    } catch (error) {
      console.error("UPDATE_DISPLAY_PICTURE_API ERROR:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Could Not Update Display Picture"
      );

      throw error;

    } finally {
      toast.dismiss(toastId);
    }
  };
}

// Update Profile
export function updateProfile(token, formData) {
  return async (dispatch) => {
    const toastId = toast.loading("Updating profile...");

    try {
      const response = await apiConnector(
        "PUT",
        UPDATE_PROFILE_API,
        formData,
        {
          Authorization: `Bearer ${token}`,
        }
      );

      console.log("UPDATE_PROFILE_API RESPONSE:", response.data);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      // Extract updated user details

      const updatedUserDetails =
        response.data.profileDetails ||
        response.data.data?.profileDetails ||
        response.data.data?.user ||
        response.data.user;

      if (!updatedUserDetails) {
        console.error(
          "Unexpected profile API response:",
          response.data
        );

        throw new Error(
          "Updated user details are missing from the API response."
        );
      }

      // Generate fallback image if required
      const userImage =
        updatedUserDetails.image ||
        `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
          `${updatedUserDetails.firstName || ""} ${updatedUserDetails.lastName || ""}`
        )}`;

      // Update Redux user
      dispatch(
        setUser({
          ...updatedUserDetails,
          image: userImage,
        })
      );

      toast.success("Profile Updated Successfully");

      return response.data;

    } catch (error) {
      console.error("UPDATE_PROFILE_API ERROR:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Could Not Update Profile"
      );

      throw error;

    } finally {
      toast.dismiss(toastId);
    }
  };
}

// Change Password
export async function changePassword(token, formData) {
  const toastId = toast.loading("Changing password...");

  try {
    const response = await apiConnector(
      "POST",
      CHANGE_PASSWORD_API,
      formData,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("CHANGE_PASSWORD_API RESPONSE:", response.data);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Password Changed Successfully");

    return response.data;

  } catch (error) {
    console.error("CHANGE_PASSWORD_API ERROR:", error);

    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Could Not Change Password"
    );

    throw error;

  } finally {
    toast.dismiss(toastId);
  }
}

// Delete Profile
export function deleteProfile(token, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Deleting account...");

    try {
      const response = await apiConnector(
        "DELETE",
        DELETE_PROFILE_API,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );

      console.log("DELETE_PROFILE_API RESPONSE:", response.data);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success("Profile Deleted Successfully");

      dispatch(logout(navigate));

      return response.data;

    } catch (error) {
      console.error("DELETE_PROFILE_API ERROR:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Could Not Delete Profile"
      );

      throw error;

    } finally {
      toast.dismiss(toastId);
    }
  };
}
