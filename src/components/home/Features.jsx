import React from "react";

const Feature = ({ icon, title, desc, btn }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition duration-300 w-[260px]">
      
      <img src={icon} alt={title} className="mx-auto mb-5 w-14" />

      <h3 className="text-lg font-semibold mb-2">{title}</h3>

      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
        {desc}
      </p>

      <button className="bg-orange-600 text-white px-5 py-2 rounded text-sm hover:bg-orange-700 transition">
        {btn}
      </button>
    </div>
  );
};

export default Feature;
