
import { useState, useMemo } from "react";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const InstructorChart = ({ courses = [] }) => {
    const [currChart, setCurrChart] = useState("students");

    // Generate stable colors based on course IDs
    const backgroundColors = useMemo(() => {
        const palette = [
            "#06D6A0",
            "#118AB2",
            "#FFD166",
            "#EF476F",
            "#9B5DE5",
            "#F15BB5",
            "#00BBF9",
            "#FEE440",
            "#8338EC",
            "#FB5607",
        ];

        return courses.map(
            (_, index) => palette[index % palette.length]
        );
    }, [courses]);

    // Student chart data
    const chartDataForStudents = {
        labels: courses.map((course) => course.courseName),

        datasets: [
            {
                label: "Students Enrolled",
                data: courses.map(
                    (course) =>
                        Number(course.totalStudentsEnrolled) || 0
                ),
                backgroundColor: backgroundColors,
                borderWidth: 2,
                borderColor: "#161D29",
                hoverOffset: 8,
            },
        ],
    };

    // Income chart data
    const chartDataForIncome = {
        labels: courses.map((course) => course.courseName),

        datasets: [
            {
                label: "Course Income",
                data: courses.map(
                    (course) =>
                        Number(course.totalAmountGenerated) || 0
                ),
                backgroundColor: backgroundColors,
                borderWidth: 2,
                borderColor: "#161D29",
                hoverOffset: 8,
            },
        ],
    };

    const currentData =
        currChart === "students"
            ? chartDataForStudents
            : chartDataForIncome;

    // Check whether there is meaningful chart data
    const hasChartData = currentData.datasets[0].data.some(
        (value) => value > 0
    );

    // Chart options
    const options = {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "bottom",

                labels: {
                    color: "#FFFFFF",
                    padding: 15,
                    usePointStyle: true,
                    pointStyle: "rectRounded",
                },
            },

            tooltip: {
                callbacks: {
                    label: (context) => {
                        const value = context.raw;

                        if (currChart === "income") {
                            return ` ${context.label}: ₹${Number(value).toLocaleString("en-IN")}`;
                        }

                        return ` ${context.label}: ${value} students`;
                    },
                },
            },
        },
    };

    if (!courses.length) {
        return (
            <div className="flex h-[350px] items-center justify-center rounded-xl bg-richblack-800 p-6 text-richblack-300">
                No course data available.
            </div>
        );
    }

    return (
        <div className="w-full rounded-xl border border-richblack-700 bg-richblack-800 p-6">

            <h2 className="text-xl font-semibold text-white">
                Visualise
            </h2>

            {/* Chart Toggle Buttons */}
            <div className="my-5 flex gap-3">

                <button
                    type="button"
                    aria-pressed={currChart === "students"}
                    onClick={() => setCurrChart("students")}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                        currChart === "students"
                            ? "bg-yellow-50 text-richblack-900"
                            : "bg-richblack-700 text-white"
                    }`}
                >
                    Students
                </button>

                <button
                    type="button"
                    aria-pressed={currChart === "income"}
                    onClick={() => setCurrChart("income")}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                        currChart === "income"
                            ? "bg-yellow-50 text-richblack-900"
                            : "bg-richblack-700 text-white"
                    }`}
                >
                    Income
                </button>

            </div>

            {/* Chart */}
            <div className="relative mx-auto flex h-[350px] w-full max-w-[450px] items-center justify-center">

                {hasChartData ? (
                    <Pie
                        data={currentData}
                        options={options}
                    />
                ) : (
                    <p className="text-center text-richblack-300">
                        No {currChart} data available yet.
                    </p>
                )}

            </div>

        </div>
    );
};

export default InstructorChart;
