"use client";

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="text-black dark:text-white py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="group relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-900 dark:via-black dark:to-gray-900 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-[0_20px_40px_0_rgba(204,243,1,0.2)] hover:-translate-y-1">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#CCF301]/5 to-[#b4ff00]/5"></div>
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#CCF301]/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#b4ff00]/10 rounded-full blur-3xl"></div>
            
            <div className="relative p-6 sm:p-8 lg:p-10 text-center">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#CCF301] to-[#D7FC4A] rounded-2xl mb-4 sm:mb-6 shadow-lg">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
              </div>
              
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-gray-900 via-black to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent font-barlow">
                Ready to Shape the Future?
              </h3>
              
              <p className="text-sm sm:text-base lg:text-lg font-medium mb-5 sm:mb-6 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed font-barlow">
                Become a creator in our thriving community. Design challenging problems, 
                mentor aspiring developers, and make a lasting impact on thousands of coding journeys worldwide.
              </p>
              
              <div className="flex justify-center items-center mb-6 sm:mb-8">
                <Link
                  href="/join-as-creator"
                  className="group relative inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 font-bold text-sm sm:text-base text-black bg-gradient-to-r from-[#CCF301] to-[#D7FC4A] rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_40px_0_rgba(204,243,1,0.3)] transform hover:-translate-y-1 shadow-lg min-w-[180px] font-barlow"
                >
                  <span className="flex items-center gap-3">
                    Join as Creator
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                    </svg>
                  </span>
                </Link>
              </div>
              
              {/* Stats below CTA */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 sm:pt-6 border-t border-gray-300 dark:border-gray-600">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-[#CCF301] mb-1 font-barlow">10K+</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-barlow">Problems</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-[#CCF301] mb-1 font-barlow">1M+</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-barlow">Solutions</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-[#CCF301] mb-1 font-barlow">500+</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-barlow">Creators</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}