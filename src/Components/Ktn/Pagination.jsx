import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => (
  <>
    <div className="mt-4 mb-20 flex justify-center items-center space-x-4">
      {/* Prev Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-md ${
          currentPage === 1
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[#14143a] text-white hover:bg-[#1e1e5c]"
        }`}
      >
        Prev
      </button>

      {/* Current Page Info */}
      <span className="text-gray-700 font-medium">
        Page {currentPage} of {totalPages}
      </span>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 rounded-md ${
          currentPage === totalPages
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[#14143a] text-white hover:bg-[#1e1e5c]"
        }`}
      >
        Next
      </button>
    </div>

    <hr className="border-0 bg-black" style={{ height: "1px" }} />
  </>
);

export default Pagination;
