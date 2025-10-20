import React, { useState } from "react";
import { FaEye, FaStar } from "react-icons/fa";

const NewsCard = ({ category }) => {
  const [isexpant, setisexpant] = useState(false);

  const handleexpand = () => {
    setisexpant(!isexpant);
  };

  console.log(category);
  return (
    <div>
      <div className="bg-white shadow-md rounded-2xl overflow-hidden mb-6 border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center gap-3">
            <img
              src={category.author.img}
              alt={category.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-800">
                {category.author.name}
              </h3>
              <p className="text-sm text-gray-500">
                {new Date(category.author.published_date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="text-gray-400 text-lg cursor-pointer">⋮</div>
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold px-4 text-gray-800 hover:text-blue-600 cursor-pointer">
          {category.title}
        </h2>

        {/* Image */}
        <img
          src={category.thumbnail_url}
          alt="news thumbnail"
          className="w-full h-auto object-cover my-3"
        />

        {/* Description */}
        <div className="px-4 text-gray-600 text-sm mb-2">
          {isexpant ? category.details : `${category.details.slice(0, 200)}...`}

          <span
            onClick={handleexpand}
            className="text-blue-600 font-medium cursor-pointer"
          >
            {isexpant ? "read less" : "read more"}
          </span>
        </div>

        {/* Tags */}
        <div className="px-4 mb-3 flex flex-wrap gap-2">
          {category.tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center px-4 py-3 border-t border-gray-100">
          <div className="flex items-center gap-2 text-orange-500">
            <FaStar />
            <span className="font-medium">{category.rating.number}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <FaEye />
            <span>{category.total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
