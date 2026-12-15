
import {
    TiStarFullOutline,
    TiStarHalfOutline,
    TiStarOutline,
} from "react-icons/ti";

function RatingStars({ Review_Count = 0, Star_Size = 20 }) {

    const rating = Math.min(
        5,
        Math.max(0, Number(Review_Count) || 0)
    );

    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex gap-1 text-yellow-100">
            {[...Array(fullStars)].map((_, i) => (
                <TiStarFullOutline
                    key={`full-${i}`}
                    size={Star_Size}
                />
            ))}

            {halfStar && (
                <TiStarHalfOutline size={Star_Size} />
            )}

            {[...Array(emptyStars)].map((_, i) => (
                <TiStarOutline
                    key={`empty-${i}`}
                    size={Star_Size}
                />
            ))}
        </div>
    );
}

export default RatingStars;
