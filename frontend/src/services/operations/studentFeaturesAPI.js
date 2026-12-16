
import { toast } from "react-hot-toast";

import rzpLogo from "../../assets/Logo/Logo-Small-Dark.png";
import { resetCart } from "../../slices/cartSlice.js";
import { setPaymentLoading } from "../../slices/courseSlice.js";
import { apiConnector } from "../apiConnector.js";
import { studentEndpoints } from "../apis.js";

const {
  COURSE_PAYMENT_API,
  COURSE_VERIFY_API,
  SEND_PAYMENT_SUCCESS_EMAIL_API,
} = studentEndpoints;

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function buyCourse(token, courses, userDetails, navigate, dispatch) {
  const toastId = toast.loading("Loading...");

  try {
    const scriptLoaded = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!scriptLoaded) {
      throw new Error("Razorpay could not be loaded. Check your connection.");
    }
    console.log("COURSES SENT:", courses);
console.log("IS ARRAY:", Array.isArray(courses));
console.log("COURSE COUNT:", courses.length);

    const orderResponse = await apiConnector(
      "POST",
      COURSE_PAYMENT_API,
      { courses },
      { Authorization: `Bearer ${token}` }
    );

    if (!orderResponse.data.success) {
      throw new Error(
        orderResponse.data.message || "Could not create payment."
      );
    }

    // Get Razorpay order from backend
    const order = orderResponse.data.order;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      currency: order.currency,
      amount: String(order.amount),
      order_id: order.id,
      name: "LearnMeet",
      description: "Course purchase",
      image: rzpLogo,

      prefill: {
        name: `${userDetails?.firstName ?? ""} ${userDetails?.lastName ?? ""}`.trim(),
        email: userDetails?.email ?? "",
      },

      handler: async (response) => {
    const isVerified = await verifyPayment(
        response,
        token,
        navigate,
        dispatch
    );

    if (isVerified) {
        await sendPaymentSuccessEmail(
            response,
            order.amount,
            token
        );
    }
},
    };

    const paymentObject = new window.Razorpay(options);

    paymentObject.open();

    paymentObject.on("payment.failed", () => {
      toast.error("Payment failed.");
    });

  } catch (error) {
    console.error("PAYMENT API ERROR", error);

    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Could not make payment."
    );

  } finally {
    toast.dismiss(toastId);
  }
}


// =================================
// VERIFY PAYMENT
// =================================


async function verifyPayment(bodyData, token, navigate, dispatch) {
    const toastId = toast.loading("Verifying payment...");

    dispatch(setPaymentLoading(true));

    try {
        const response = await apiConnector(
            "POST",
            COURSE_VERIFY_API,
            bodyData,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        if (!response.data.success) {
            throw new Error(
                response.data.message || "Could not verify payment."
            );
        }

        toast.success("Payment successful. You are enrolled.");

        dispatch(resetCart());

        navigate("/dashboard/enrolled-courses");

        return true;

    } catch (error) {
        console.error("PAYMENT VERIFY ERROR", error);

        toast.error(
            error.response?.data?.message ||
            error.message ||
            "Could not verify payment."
        );

        return false;

    } finally {
        toast.dismiss(toastId);
        dispatch(setPaymentLoading(false));
    }
}


async function sendPaymentSuccessEmail(response,amount,token){
  try{
    await apiConnector("POST",SEND_PAYMENT_SUCCESS_EMAIL_API,{
      orderId:response.razorpay_order_id,
      paymentId:response.razorpay_payment_id,
      amount,
    },{
      Authorization:`Bearer ${token}`
    })
  }
  catch(error){
    console.log("Payment Success Email error....",error);
  }
}


