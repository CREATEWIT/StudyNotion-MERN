import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { apiConnector } from "../services/apiConnector.js";
import { categories, courseEndpoints } from "../services/apis.js";

const Catalog = () => {
  const { categoryId } = useParams();
  const [categoryList, setCategoryList] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    const loadCatalog = async () => {
      setLoading(true);
      setError("");

      try {
        const [categoryResponse, courseResponse] = await Promise.all([
          apiConnector("GET", categories.CATEGORIES_API),
          apiConnector("GET", courseEndpoints.GET_ALL_COURSE_API),
        ]);

        if (!categoryResponse.data?.success || !courseResponse.data?.success) {
          throw new Error("The catalog could not be loaded.");
        }

        if (isCurrent) {
          setCategoryList(
            Array.isArray(categoryResponse.data.allCategory)
              ? categoryResponse.data.allCategory
              : []
          );
          setCourses(
            Array.isArray(courseResponse.data.data) ? courseResponse.data.data : []
          );
        }
      } catch (loadError) {
        if (isCurrent) {
          setError("Could not load the catalog. Please try again later.");
        }
      } finally {
        if (isCurrent) setLoading(false);
      }
    };

    loadCatalog();
    return () => {
      isCurrent = false;
    };
  }, []);

  const selectedCategory = categoryList.find(
    (category) => String(category._id) === String(categoryId)
  );
  const visibleCourses = categoryId
    ? courses.filter(
        (course) =>
          String(course.category?._id ?? course.category) === String(categoryId)
      )
    : courses;

  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex-1 bg-richblack-900 text-white">
      <section className="bg-richblack-800 px-5 py-12">
        <div className="mx-auto w-11/12 max-w-maxContent">
          <p className="mb-3 text-sm text-richblack-300">
            Home <span className="mx-2">/</span> Catalog
            {selectedCategory && <span> / {selectedCategory.name}</span>}
          </p>
          <h1 className="text-3xl font-semibold md:text-4xl">
            {selectedCategory?.name || "Course Catalog"}
          </h1>
          <p className="mt-3 max-w-2xl text-richblack-200">
            {selectedCategory?.description ||
              "Browse courses and find your next skill to learn."}
          </p>
        </div>
      </section>

      <section className="mx-auto w-11/12 max-w-maxContent py-10">
        <h2 className="mb-4 text-xl font-semibold">Browse categories</h2>
        <div className="mb-10 flex flex-wrap gap-3">
          <Link
            to="/catalog"
            className={`rounded-full px-4 py-2 text-sm ${
              !categoryId
                ? "bg-yellow-50 text-richblack-900"
                : "bg-richblack-800 text-richblack-100 hover:bg-richblack-700"
            }`}
          >
            All courses
          </Link>
          {categoryList.map((category) => (
            <Link
              key={category._id}
              to={`/catalog/${category._id}`}
              className={`rounded-full px-4 py-2 text-sm ${
                String(category._id) === String(categoryId)
                  ? "bg-yellow-50 text-richblack-900"
                  : "bg-richblack-800 text-richblack-100 hover:bg-richblack-700"
              }`}
            >
              {category.name}
            </Link>
          ))}
        </div>

        <h2 className="mb-5 text-2xl font-semibold">
          {selectedCategory ? `${selectedCategory.name} courses` : "All courses"}
        </h2>

        {loading ? (
          <p className="text-richblack-200">Loading courses…</p>
        ) : error ? (
          <p className="text-pink-200">{error}</p>
        ) : visibleCourses.length === 0 ? (
          <p className="text-richblack-200">
            {categoryId
              ? "There are no courses in this category yet."
              : "There are no courses to show yet."}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <article
                key={course._id}
                className="overflow-hidden rounded-lg border border-richblack-700 bg-richblack-800"
              >
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="h-48 bg-richblack-700" />
                )}
                <div className="p-5">
                  <p className="mb-2 text-sm text-yellow-100">
                    {course.category?.name || "Course"}
                  </p>
                  <h3 className="text-lg font-semibold">{course.courseName}</h3>
                  <p className="mt-4 text-lg font-medium text-yellow-100">
                    ₹ {course.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Catalog;
