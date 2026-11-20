import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import CountryCode from "../../data/countrycode.json";

const ContactUsForm = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      countrycode: "+91",
    },
  });

  const submitContactForm = async (data) => {
    setLoading(true);
    try {
      // const response = await apiConnector("POST", contactusEndpoint.CONTACT_US_API, data);
      console.log("Logging Data", data);
    } catch (error) {
      console.error("Submission Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset({
        email: "",
        firstname: "",
        lastname: "",
        message: "",
        phoneNo: "",
        countrycode: "+91",
      });
    }
  }, [reset, isSubmitSuccessful]);

  return (
    <form
      onSubmit={handleSubmit(submitContactForm)}
      className="flex flex-col gap-7 text-white"
    >
      {/* Name Row */}
      <div className="flex flex-col gap-5 lg:flex-row">
        {/* First Name */}
        <div className="flex flex-col gap-2 lg:w-[48%]">
          <label htmlFor="firstname" className="text-sm text-richblack-5">
            First Name <sup className="text-pink-200">*</sup>
          </label>
          <input
            type="text"
            id="firstname"
            placeholder="Enter first name"
            className="rounded-lg bg-richblack-800 p-3 text-richblack-5 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-50"
            {...register("firstname", { required: "Please enter your first name" })}
          />
          {errors.firstname && (
            <span className="-mt-1 text-xs text-yellow-100">
              {errors.firstname.message}
            </span>
          )}
        </div>

        {/* Last Name */}
        <div className="flex flex-col gap-2 lg:w-[48%]">
          <label htmlFor="lastname" className="text-sm text-richblack-5">
            Last Name <sup className="text-pink-200">*</sup>
          </label>
          <input
            type="text"
            id="lastname"
            placeholder="Enter last name"
            className="rounded-lg bg-richblack-800 p-3 text-richblack-5 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-50"
            {...register("lastname", { required: "Please enter your last name" })}
          />
          {errors.lastname && (
            <span className="-mt-1 text-xs text-yellow-100">
              {errors.lastname.message}
            </span>
          )}
        </div>
      </div>

      {/* Email Address */}
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm text-richblack-5">
          Email Address <sup className="text-pink-200">*</sup>
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter email address"
          className="rounded-lg bg-richblack-800 p-3 text-richblack-5 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-50"
          {...register("email", {
            required: "Please enter your email address",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
        />
        {errors.email && (
          <span className="-mt-1 text-xs text-yellow-100">
            {errors.email.message}
          </span>
        )}
      </div>

      {/* Phone Number */}
      <div className="flex flex-col gap-2">
        <label htmlFor="phonenumber" className="text-sm text-richblack-5">
          Phone Number <sup className="text-pink-200">*</sup>
        </label>

        <div className="flex flex-row gap-5">
          {/* Country Code Dropdown */}
          <div className="flex w-[85px] flex-col gap-2">
            <select
              id="dropdown"
              className="rounded-lg bg-richblack-800 p-3 text-richblack-5 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-50"
              {...register("countrycode", { required: true })}
            >
              {CountryCode.map((element, index) => (
                <option key={index} value={element.code}>
                  {element.code} - {element.country}
                </option>
              ))}
            </select>
          </div>

          {/* Phone Number Input */}
          <div className="flex w-[calc(100%-105px)] flex-col gap-2">
            <input
              type="tel"
              id="phonenumber"
              placeholder="12345 67890"
              className="rounded-lg bg-richblack-800 p-3 text-richblack-5 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-50"
              {...register("phoneNo", {
                required: {
                  value: true,
                  message: "Please enter your phone number",
                },
                maxLength: { value: 12, message: "Invalid phone number" },
                minLength: { value: 10, message: "Invalid phone number" },
                pattern: {
                  value: /^[0-9]+$/,
                  message: "Please enter digits only",
                },
              })}
            />
          </div>
        </div>

        {errors.phoneNo && (
          <span className="-mt-1 text-xs text-yellow-100">
            {errors.phoneNo.message}
          </span>
        )}
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm text-richblack-5">
          Message <sup className="text-pink-200">*</sup>
        </label>
        <textarea
          id="message"
          rows="7"
          placeholder="Enter your message here"
          className="rounded-lg bg-richblack-800 p-3 text-richblack-5 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-50"
          {...register("message", { required: "Please enter your message" })}
        />
        {errors.message && (
          <span className="-mt-1 text-xs text-yellow-100">
            {errors.message.message}
          </span>
        )}
      </div>

      {/* Submit Button */}
      <button
        disabled={loading}
        type="submit"
        className={`rounded-md bg-yellow-50 px-6 py-3 text-center text-base font-bold text-black shadow-md transition-all duration-200 ${
          loading
            ? "cursor-not-allowed opacity-50"
            : "hover:scale-95 hover:shadow-none"
        }`}
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default ContactUsForm;
