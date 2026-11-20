
const IconBtn = ({
  text,
  onclick,
  children,
  disabled = false,
  outline = false,
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onclick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-2 font-semibold transition-all duration-200 ${
        outline
          ? "border border-richblack-400 text-richblack-5 hover:bg-richblack-700"
          : "bg-yellow-50 text-richblack-900 hover:bg-yellow-100"
      } ${
        disabled
          ? "cursor-not-allowed opacity-50"
          : "cursor-pointer"
      }`}
    >
      {text}
      {children}
    </button>
  );
};

export default IconBtn;
