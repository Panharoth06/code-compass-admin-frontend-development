"use client";

export default function MissionSection() {
  const missionItems = [
    {
      icon: "< >",
      title: "Algorithm Mastery",
      desc: "From basic sorting to advanced dynamic programming, master every data structure and algorithm with progressive difficulty levels.",
    },
    {
      icon: "🤖",
      title: "Beginner-Friendly",
      desc: "Step-by-step challenges designed to help beginners gain confidence and grow their coding skills efficiently.",
    },
    {
      icon: "🚀",
      title: "Problem-Solving Skills",
      desc: "Sharpen your problem-solving skills and get ready for real-world technical interviews.",
    },
  ];

  return (
    <section className="text-black dark:text-white py-12 sm:py-16 mb-8 sm:mb-16 text-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#D7FC4A] mb-4 sm:mb-6">
          Our Mission
        </h3>
        <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed">
          Providing world-class algorithmic training and interview preparation
          through challenging problems, competitive programming, and
          comprehensive system design education.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {missionItems.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center p-6 sm:p-8 rounded-xl border border-gray-300 dark:border-gray-700 transition-all duration-300 hover:shadow-[0_0_30px_0_rgba(180,255,0,0.3)] hover:scale-105 bg-white dark:bg-gray-800/50 backdrop-blur-sm"
            >
              <div className="p-4 sm:p-5 bg-gray-800 dark:bg-gray-700 rounded-full mb-4 sm:mb-6 text-2xl sm:text-3xl">
                {item.icon}
              </div>
              <h4 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                {item.title}
              </h4>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed text-center">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}