"use client";

export default function CodeDesignSection() {
  return (
    <section className="text-black dark:text-white py-12 sm:py-16 mb-8 sm:mb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="order-2 lg:order-1">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#D7FC4A] leading-tight">
            Where Code Meets Design <br />
            <span className="text-black dark:text-white">Excellence</span>
          </h3>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
            CodeCompass provides a comprehensive suite of coding challenges,
            from basic algorithms to advanced system design. Our platform
            mirrors real technical interviews with{" "}
            <span className="font-semibold text-[#D7FC4A]">
              curated problems from FAANG companies and competitive
              programming contests,
            </span>{" "}
            enhanced with integrated Figma design challenges for full-stack
            mastery.
          </p>
        </div>

        {/* Code Block */}
        <div className="order-1 lg:order-2 bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="ml-4 text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
              CodeCompass.js
            </span>
          </div>
          <pre className="text-xs sm:text-sm font-mono overflow-auto">
            <code className="text-gray-800 dark:text-gray-200">
              {`// Two Sum - Classic Algorithm Problem
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}
// Time: O(n), Space: O(n)`}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}