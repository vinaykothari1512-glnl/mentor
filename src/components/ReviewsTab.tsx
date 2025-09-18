import React from 'react';
import { Star, ThumbsUp, MessageCircle } from 'lucide-react';
import { Review } from '../types';

interface ReviewsTabProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

export function ReviewsTab({ reviews, rating, reviewCount }: ReviewsTabProps) {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />);
    }
    
    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star className="w-4 h-4 text-gray-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
          </div>
        </div>
      );
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }
    
    return stars;
  };

  const ratingDistribution = [
    { stars: 5, count: 96, percentage: 75 },
    { stars: 4, count: 26, percentage: 20 },
    { stars: 3, count: 4, percentage: 3 },
    { stars: 2, count: 1, percentage: 1 },
    { stars: 1, count: 1, percentage: 1 }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Ratings & Reviews</h2>
      
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <div className="md:w-1/3">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">{rating}</div>
            <div className="flex justify-center mb-2">
              {renderStars(rating)}
            </div>
            <div className="text-gray-600">{reviewCount} reviews</div>
          </div>
          
          <div className="mt-6 space-y-3">
            {ratingDistribution.map((dist) => (
              <div key={dist.stars} className="flex items-center">
                <span className="w-8 text-sm font-medium text-gray-900">{dist.stars}</span>
                <Star className="w-4 h-4 text-yellow-400 ml-1 mr-2" />
                <div className="flex-1 h-2 bg-gray-200 rounded-full mx-2">
                  <div 
                    className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                    style={{ width: `${dist.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 w-8 text-right">{dist.count}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="md:w-2/3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900">All Reviews</h3>
            <select className="border rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>Most Recent</option>
              <option>Most Helpful</option>
              <option>Highest Rated</option>
              <option>Lowest Rated</option>
            </select>
          </div>
          
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b pb-6 last:border-b-0">
                <div className="flex items-center mb-2">
                  <img 
                    src={review.customerAvatar} 
                    alt={review.customerName}
                    className="w-10 h-10 rounded-full mr-3 object-cover"
                  />
                  <div>
                    <div className="font-medium">{review.customerName}</div>
                    <div className="flex items-center text-sm text-gray-500">
                      <div className="flex mr-2">
                        {renderStars(review.rating)}
                      </div>
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{review.title}</h4>
                <div className="text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded-full inline-block mb-2">
                  {review.sessionType}
                </div>
                <p className="text-gray-700 mb-3">{review.content}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <button className="flex items-center mr-4 hover:text-purple-600 transition-colors">
                    <ThumbsUp className="w-4 h-4 mr-1" />
                    <span>{review.likes}</span>
                  </button>
                  <button className="flex items-center hover:text-purple-600 transition-colors">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    <span>Reply</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}