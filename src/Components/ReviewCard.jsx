import React from "react";
import { FaStar } from "react-icons/fa";

export default function ReviewCard({
  name,
  role,
  company,
  review,
  image,
  rating = 5,
  highlighted = false,
}) {
  return (
    <div
      className={`w-[420px] min-h-[480px] rounded-2xl p-8 flex flex-col justify-between transition
      ${
        highlighted
          ? "bg-white text-[#212529]"
          : "bg-[#4F9CF9] text-white"
      }`}
    >
      <div>
        <img
          src={image}
          alt={name}
          className="w-14 h-14 rounded-full object-cover mb-6"
        />

        <p className="text-lg leading-relaxed mb-10">
          “{review}”
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">{name}</h3>
          <p
            className={`text-sm ${
              highlighted ? "text-gray-500" : "text-blue-100"
            }`}
          >
            {role}, {company}
          </p>
        </div>

        <div className="flex gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <FaStar
              key={i}
              className="text-[#FFD35A]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}