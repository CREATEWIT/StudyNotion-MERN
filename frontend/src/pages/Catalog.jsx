
import { useState, useEffect } from "react";
import Footer from "../Components/common/Footer";
import { useParams } from "react-router-dom";
import { apiConnector } from "../services/apiConnector";
import { categories } from "../services/apis";
import { getCatalogPageData } from "../services/operations/pageAndComponentData.js";
import CourseSlider from "../Components/core/Catalog/CourseSlider.jsx";

const Catalog = () => {
    const { catalogName } = useParams();

    const [catalogPageData, setCatalogPageData] = useState(null);
    const [categoryId, setCategoryId] = useState("");

    useEffect(() => {
        const getCategories = async () => {
            try {
                const res = await apiConnector(
                    "GET",
                    categories.CATEGORIES_API
                );

                const allCategories = res?.data?.allCategory || [];

                const matchedCategory = allCategories.find(
                    (ct) =>
                        ct.name.split(" ").join("-").toLowerCase() === catalogName
                );

                if (matchedCategory) {
                    setCategoryId(matchedCategory._id);
                } else {
                    setCategoryId("");
                    console.error("Category not found:", catalogName);
                }
            } catch (error) {
                console.error("GET CATEGORIES ERROR:", error);
            }
        };

        getCategories();
    }, [catalogName]);

    useEffect(() => {
        const getCategoryDetails = async () => {
            if (!categoryId) return;

            try {
                const res = await getCatalogPageData(categoryId);
                setCatalogPageData(res);
            } catch (error) {
                console.error("Error fetching category details:", error);
            }
        };

        getCategoryDetails();
    }, [categoryId]);

    const differentCategoryCourses =
        catalogPageData?.data?.differentCategory?.flatMap(
            (category) => category.courses || []
        ) || [];

    const selectedCategory = catalogPageData?.data?.selectedCategory;

    return (
        <div className="w-full min-w-0 text-richblack-5">

            {/* Category Details */}
            <div className="bg-richblack-800 px-4 py-10 sm:px-8 sm:py-14 lg:px-16 lg:py-16">

                <div className="mx-auto w-full max-w-[1200px]">

                    <p className="mb-5 text-sm text-richblack-300 sm:text-base">
                        Home / Catalog /
                        <span className="ml-1 text-yellow-50">
                            {selectedCategory?.name}
                        </span>
                    </p>

                    <h1 className="mb-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">
                        {selectedCategory?.name}
                    </h1>

                    <p className="max-w-3xl text-sm leading-6 text-richblack-300 sm:text-base sm:leading-7">
                        {selectedCategory?.description}
                    </p>

                </div>
            </div>

            {/* Course Sections */}
            <div className="mx-auto flex w-11/12 max-w-[1200px] flex-col gap-12 py-10 sm:py-14 lg:gap-16 lg:py-16">

                {/* Section 1 */}
                <section className="w-full min-w-0">

                    <h2 className="mb-5 text-xl font-semibold sm:text-2xl">
                        Course to get you started
                    </h2>

                    <div className="mb-6 flex flex-wrap gap-x-5 gap-y-3 text-sm sm:text-base">
                        <p className="cursor-pointer text-yellow-50">
                            Most Popular
                        </p>

                        <p className="cursor-pointer text-richblack-300">
                            New
                        </p>
                    </div>

                    <CourseSlider
                        Courses={selectedCategory?.courses || []}
                    />

                </section>

                {/* Section 2 */}
                <section className="w-full min-w-0">

                    <h2 className="mb-6 text-xl font-semibold sm:text-2xl">
                        Top Course in {selectedCategory?.name}
                    </h2>

                    <CourseSlider
                        Courses={differentCategoryCourses}
                    />

                </section>

                {/* Section 3 */}
                <section className="w-full min-w-0">

                    <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                        Frequently Bought
                    </h2>

                    <p className="text-sm text-richblack-300 sm:text-base">
                        {catalogPageData?.data?.topEnrolledCategory
                            ?.categoryDetails?.name || "No enrollment data available"}
                    </p>

                </section>

            </div>

            <Footer />

        </div>
    );
};

export default Catalog;
