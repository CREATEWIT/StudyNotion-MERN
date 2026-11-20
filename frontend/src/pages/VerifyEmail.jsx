import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import OTPInput from "react-otp-input";
import { Link, useNavigate } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";
import { RxCountdownTimer } from "react-icons/rx";
import { sendOtp, signUp } from "../services/operations/authAPI";

const VerifyEmail = () => {
  const { signupData, loading } = useSelector((state) => state.auth);
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    // Only allow access to this route when user has filled the signup form
    if (!signupData) {
      navigate("/signup");
    }
  }, [signupData, navigate]);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    const {
      accountType,
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    } = signupData;

    dispatch(
      signUp(
        accountType,
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        otp,
        navigate
      )
    );
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] grid place-items-center bg-[#000814] px-4">
      {loading ? (
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-300 text-lg font-medium">Verifying...</p>
        </div>
      ) : (
        <div className="max-w-[500px] w-full p-6 sm:p-8 bg-[#161D29] rounded-xl border border-slate-700/60 shadow-2xl">
          {/* Heading */}
          <h1 className="text-[#F1F2FF] font-semibold text-2xl sm:text-3xl leading-tight">
            Verify Email
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg leading-relaxed my-4 text-[#AFB2BF]">
            A verification code has been sent to{" "}
            <span className="text-slate-200 font-medium">
              {signupData?.email || "your email"}
            </span>
            . Enter the 6-digit code below.
          </p>

          {/* Form */}
          <form onSubmit={handleOnSubmit}>
            <OTPInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderInput={(props) => (
                <input
                  {...props}
                  placeholder="-"
                  style={{
                    boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                  }}
                  className="w-[44px] sm:w-[56px] h-[48px] sm:h-[56px] border-0 bg-[#2C333F] rounded-lg text-[#F1F2FF] text-center text-xl font-semibold focus:border-0 focus:outline-2 focus:outline-[#FFD60A] transition-all"
                />
              )}
              containerStyle={{
                justifyContent: "space-between",
                gap: "0 6px",
              }}
            />

            <button
              type="submit"
              disabled={otp.length < 6}
              className="w-full bg-[#FFD60A] py-3 px-4 rounded-lg mt-6 font-semibold text-[#000814] hover:bg-[#ffe14d] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              Verify Email
            </button>
          </form>

          {/* Bottom Actions */}
          <div className="mt-6 flex items-center justify-between">
            <Link to="/login">
              <p className="text-[#F1F2FF] hover:text-[#FFD60A] flex items-center gap-x-2 text-sm sm:text-base transition-colors">
                <BiArrowBack className="text-lg" /> Back to Login
              </p>
            </Link>

            <button
              type="button"
              className="flex items-center text-[#47A5C5] hover:text-[#70c4e0] gap-x-2 text-sm sm:text-base font-medium transition-colors cursor-pointer"
              onClick={() => dispatch(sendOtp(signupData.email, navigate))}
            >
              <RxCountdownTimer className="text-lg" />
              Resend it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifyEmail;
