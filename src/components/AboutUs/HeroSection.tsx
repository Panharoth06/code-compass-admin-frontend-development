"use client";

import Image from "next/image";
import GridBackground from "./GridBackground";

// =================== Data ===================
const stats = [
  { value: "100+", label: "Algorithm Challenges" },
  { value: "150K+", label: "Developer Community" },
  { value: "95%", label: "Interview Success" },
  { value: "FAANG", label: "Placement Rate" },
];

// Reusable Stat Card
function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-white dark:bg-[#1a1a1a] p-4 sm:p-6 rounded-xl text-center shadow-lg transition-all duration-300 hover:shadow-[0_0_30px_0_rgba(180,255,0,0.3)] hover:scale-105 border border-gray-200 dark:border-gray-700">
      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#b4ff00]">{value}</p>
      <p className="mt-1 sm:mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">{label}</p>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative text-black dark:text-white py-12 sm:py-16 lg:py-20 mb-8 sm:mb-16 overflow-hidden">
      {/* Grid Background */}
      <GridBackground 
        className="opacity-30" 
        gridSize={50} 
        gridOpacity={0.2} 
        fadeEdges={true} 
      />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12 sm:mb-16 flex flex-col items-center">
          <div className="flex items-center justify-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
            <Image
              src="/compass.png"
              alt="CodeCompass Logo"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12"
              onError={() => {}}
              unoptimized={true}
            />
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">CodeCompass</h3>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-center leading-tight">
            Navigate Your <span className="text-[#b4ff00]">Coding</span> <br />
            <span className="text-[#b4ff00]">Journey</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-4xl text-gray-700 dark:text-gray-300 mt-4 sm:mt-6 text-center px-4 leading-relaxed">
            Master data structures, algorithms, and system design with our
            comprehensive coding platform. Practice with{" "}
            <strong className="text-[#b4ff00] font-bold">
              real interview questions
            </strong>{" "}
            from top tech companies.
          </p>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16 max-w-6xl mx-auto">
          {stats.map((stat, i) => (
            <StatCard key={i} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}