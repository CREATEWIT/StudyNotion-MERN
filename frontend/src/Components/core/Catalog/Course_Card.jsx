
import { useEffect, useState } from "react";
import RatingStars from "../../common/RatingStars.jsx";
import { Link } from "react-router-dom";
import GetAvgRating from "../../../utils/avgRating.js";

const Course_Card = ({ course, Height }) => {
  const [avgReviewCount, setAvgReviewCount] = useState(0);

  useEffect(() => {
    const count = GetAvgRating(course?.ratingAndReview || []);
    setAvgReviewCount(count);
  }, [course?.ratingAndReview]);

  return (
    <div>
      <Link to={`/courses/${course?._id}`}>
        <div>
          <img
            src={course?.thumbnail}
            alt="Course thumbnail"
            className={`${Height} w-full rounded-xl object-cover`}
          />

          <div>
            <p>{course?.courseName}</p>

            <p>
              {course?.courseInstructor?.[0]?.firstName}{" "}
              {course?.courseInstructor?.[0]?.lastName}
            </p>

            <div>
              <span>{avgReviewCount || 0}</span>

              <RatingStars Review_Count={avgReviewCount} />

              <span>
                {course?.ratingAndReview?.length || 0} Ratings
              </span>
            </div>

            <p>₹{course?.price}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Course_Card;
