import { Star } from "lucide-react";
import { Review } from "../../types";
import StarRating from "./star-rating";

interface ReviewsTabProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}
const mockReviews = [
  {
    id: 1,
    name: "Jim Thompson",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    rating: 5,
    timeAgo: "4 months ago",
    text: "This course completely changed how I approach design problems. The section on user research was particularly helpful.",
  },
  {
    id: 2,
    name: "King Anyamei",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    rating: 4,
    timeAgo: "5 months ago",
    text: "Great content and well structured. I would have liked more practical exercises, but overall very informative.",
  },
  {
    id: 3,
    name: "Taylor Kim",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    rating: 5,
    timeAgo: "3 months ago",
    text: "The instructors are knowledgeable and explain concepts clearly. I feel much more confident in my UX skills after taking this course.",
  },
];

const renderStars = ({ rating }: any) => {
  return [...Array(5)].map((_, index) => (
    <Star
      key={index}
      size={14}
      className={`${
        index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
      }`}
    />
  ));
};

const ReviewsTab: React.FC<ReviewsTabProps> = ({
  reviews,
  rating,
  reviewCount,
}) => (
  <div className="space-y-6">
    <div className="flex items-center gap-6">
      <div className="text-center">
        <div className="text-4xl font-bold text-gray-900">{rating}</div>
        <StarRating rating={rating} size="lg" />
        <p className="text-sm text-gray-600 mt-1">{reviewCount} reviews</p>
      </div>
      <div className="flex-1">
        {[5, 4, 3, 2, 1].map((stars) => (
          <div key={stars} className="flex items-center gap-2 mb-1">
            <span className="text-sm text-gray-600 w-2">{stars}</span>
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{
                  width: stars === 5 ? "80%" : stars === 4 ? "15%" : "5%",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="border-b pb-4 last:border-b-0">
          <div className="flex items-center gap-3 mb-2">
            <img
              src={review.user.avatar}
              alt={review.user.name}
              className="w-8 h-8 rounded-full"
            />
            <div>
              <p className="font-medium text-gray-900">{review.user.name}</p>
              <div className="flex items-center gap-2">
                <StarRating rating={review.rating} size="sm" />
                <span className="text-xs text-gray-500">{review.timeAgo}</span>
              </div>
            </div>
          </div>
          <p className="text-gray-700 text-sm">{review.comment}</p>
        </div>
      ))}
    </div>

    <div className="max-w-2xl mx-auto p-6">
      <div className="space-y-6">
        {mockReviews.map((review) => (
          <div key={review.id} className="flex gap-4">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-10 h-10 rounded-full object-cover"
              />
            </div>

            {/* Review Content */}
            <div className="flex-1">
              {/* Name and Rating */}
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium text-gray-900">{review.name}</h4>
                <div className="flex items-center gap-1">
                  {renderStars(review.rating)}
                </div>
              </div>

              {/* Time */}
              <p className="text-sm text-gray-500 mb-2">{review.timeAgo}</p>

              {/* Review Text */}
              <p className="text-gray-700 leading-relaxed">{review.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="flex justify-center">
      <button className="p-2 border border-[#1C398E] rounded-lg text-[#1C398E] hover:bg-gray-50">
        Load more reviews
      </button>
    </div>
  </div>
);

export default ReviewsTab;
