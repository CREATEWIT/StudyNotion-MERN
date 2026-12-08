import { FaStar } from "react-icons/fa"
import { RiDeleteBin6Line } from "react-icons/ri"
import { useDispatch, useSelector } from "react-redux"

import { removeFromCart } from "../../../../slices/cartSlice"

const RenderCartCourses = ()=> {
  const { cart } = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  return (
    <div className="flex flex-1 flex-col">
      {cart.map((course, indx) => {
        const reviews = course?.ratingAndReviews ?? []
        const averageRating = reviews.length
          ? reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) /
            reviews.length
          : 0

        return (
        <div
          key={course._id}
          className={`flex w-full flex-wrap items-start justify-between gap-6 ${
            indx !== cart.length - 1 && "border-b border-b-richblack-400 pb-6"
          } ${indx !== 0 && "mt-6"} `}
        >
          <div className="flex flex-1 flex-col gap-4 xl:flex-row">
            <img
              src={course?.thumbnail}
              alt={course?.courseName}
              className="h-[148px] w-[220px] rounded-lg object-cover"
            />
            <div className="flex flex-col space-y-1">
              <p className="text-lg font-medium text-richblack-5">
                {course?.courseName}
              </p>
              <p className="text-sm text-richblack-300">
                {course?.category?.name}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-yellow-5">
                  {averageRating ? averageRating.toFixed(1) : "No rating"}
                </span>
                <span className="flex gap-0.5" aria-label={`${averageRating.toFixed(1)} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <FaStar
                      key={index}
                      className={
                        index < Math.round(averageRating)
                          ? "text-yellow-50"
                          : "text-richblack-500"
                      }
                    />
                  ))}
                </span>
                <span className="text-richblack-400">
                  {reviews.length} Ratings
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <button
              onClick={() => dispatch(removeFromCart(course._id))}
              className="flex items-center gap-x-1 rounded-md border border-richblack-600 bg-richblack-700 py-3 px-[12px] text-pink-200"
            >
              <RiDeleteBin6Line />
              <span>Remove</span>
            </button>
            <p className="mb-6 text-3xl font-medium text-yellow-100">
              ₹ {course?.price}
            </p>
          </div>
        </div>
        )
      })}
    </div>
  )
}


export default RenderCartCourses;
