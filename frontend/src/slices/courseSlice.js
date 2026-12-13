
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    paymentLoading: false,
    step: 1,
    course: null,
    editCourse: false,
};

const courseSlice = createSlice({
    name: "course",
    initialState,
    reducers: {
        setPaymentLoading(state, action) {
            state.paymentLoading = action.payload;
        },

        setStep(state, action) {
            state.step = action.payload;
        },

        setCourse(state, action) {
            state.course = action.payload;
        },

        setEditCourse(state, action) {
            state.editCourse = action.payload;
        },

        resetCourseState(state) {
            state.paymentLoading = false;
            state.step = 1;
            state.course = null;
            state.editCourse = false;
        },
    },
});

export const {
    setPaymentLoading,
    setStep,
    setCourse,
    setEditCourse,
    resetCourseState,
} = courseSlice.actions;

export default courseSlice.reducer;
