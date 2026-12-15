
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

  // Fetch all categories and find the selected category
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

  // Fetch selected category details
  useEffect(() => {
    const getCategoryDetails = async () => {
      if (!categoryId) return;

      try {
        const res = await getCatalogPageData(categoryId);

        console.log(
  "Selected Category:",
  res?.data?.selectedCategory
);

console.log(
  "Courses:",
  res?.data?.selectedCategory?.courses
);

        setCatalogPageData(res);
      } catch (error) {
        console.error("Error fetching category details:", error);
      }
    };

    getCategoryDetails();
  }, [categoryId]);

  // Get courses from different categories
  const differentCategoryCourses =
    catalogPageData?.data?.differentCategory?.flatMap(
      (category) => category.courses || []
    ) || [];

  return (
    <div>
      {/* Category Details */}
      <div>
        <p>
          Home / Catalog /
          <span>
            {catalogPageData?.data?.selectedCategory?.name}
          </span>
        </p>

        <h1>
          {catalogPageData?.data?.selectedCategory?.name}
        </h1>

        <p>
          {catalogPageData?.data?.selectedCategory?.description}
        </p>
      </div>

      {/* Section 1: Selected Category Courses */}
      <div>
        <h2>Course to get you started</h2>

        <div className="flex gap-x-5">
          <p>Most Popular</p>
          <p>New</p>
        </div>

        <CourseSlider
          Courses={
            catalogPageData?.data?.selectedCategory?.courses || []
          }
        />
      </div>

      {/* Section 2: Courses from Other Categories */}
      <div>
        <h2>
          Top Course in{" "}
          {catalogPageData?.data?.selectedCategory?.name}
        </h2>

        <CourseSlider Courses={differentCategoryCourses} />
      </div>

      {/* Section 3: Frequently Bought */}
      <div>
        <h2>Frequently Bought</h2>

        <p>
          {catalogPageData?.data?.topEnrolledCategory
            ?.categoryDetails?.name || "No enrollment data available"}
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Catalog;
