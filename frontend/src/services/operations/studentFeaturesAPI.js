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

export async function BuyCourse(token, courses, userDetails, navigate, dispatch) {
  const toastId = toast.loading("Loading...");

  try {
    const scriptLoaded = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );
    if (!scriptLoaded) {
      throw new Error("Razorpay could not be loaded. Check your connection.");
    }

    const orderResponse = await apiConnector(
      "POST",
      COURSE_PAYMENT_API,
      { courses },
      { Authorization: `Bearer ${token}` }
    );

    if (!orderResponse.data.success) {
      throw new Error(orderResponse.data.message || "Could not create payment.");
    }

    const order = orderResponse.data.data;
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
      handler: (response) => {
        sendPaymentSuccessEmail(response, order.amount, token);
        verifyPayment({ ...response, courses }, token, navigate, dispatch);
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
    paymentObject.on("payment.failed", () => toast.error("Payment failed."));
  } catch (error) {
    console.error("PAYMENT API ERROR", error);
    toast.error(error.message || "Could not make payment.");
  } finally {
    toast.dismiss(toastId);
  }
}

async function verifyPayment(bodyData, token, navigate, dispatch) {
  const toastId = toast.loading("Verifying payment...");
  dispatch(setPaymentLoading(true));

  try {
    const response = await apiConnector("POST", COURSE_VERIFY_API, bodyData, {
      Authorization: `Bearer ${token}`,
    });
    if (!response.data.success) {
      throw new Error(response.data.message || "Could not verify payment.");
    }

    toast.success("Payment successful. You are enrolled.");
    dispatch(resetCart());
    navigate("/dashboard/enrolled-courses");
  } catch (error) {
    console.error("PAYMENT VERIFY ERROR", error);
    toast.error(error.message || "Could not verify payment.");
  } finally {
    toast.dismiss(toastId);
    dispatch(setPaymentLoading(false));
  }
}

async function sendPaymentSuccessEmail(response, amount, token) {
  try {
    await apiConnector(
      "POST",
      SEND_PAYMENT_SUCCESS_EMAIL_API,
      {
        orderId: response.razorpay_order_id,
        paymentId: response.razorpay_payment_id,
        amount,
      },
      { Authorization: `Bearer ${token}` }
    );
  } catch (error) {
    console.error("PAYMENT SUCCESS EMAIL ERROR", error);
  }
}
