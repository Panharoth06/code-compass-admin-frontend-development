"use client";

import { useState } from "react";
import Image from "next/image";

// Custom SVG Icons
const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const EmailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
);

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

interface TeamCardProps extends TeamMember {
  size?: string;
}

// Professional Team Member Card with compass frame
interface SocialLinks {
  facebook?: string;
  linkedin?: string;
  github?: string;
  email?: string;
}

interface TeamCardProps extends TeamMember {
  size?: string;
  socialLinks?: SocialLinks;
}

// Professional Team Member Card with compass frame
export default function TeamCard({ 
  name, 
  role, 
  image, 
  bio, 
  size = "w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80",
  socialLinks = {}
}: TeamCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState(image);

  const handleImageError = () => {
    setImageError(true);
    setImageSrc("/img/default-avatar.png");
  };

  return (
    <>
      <div className="flex flex-col items-center text-center group">
        <div className={`compass-frame-container relative ${size} mb-4`}>
          {/* Compass Frame with Points */}
          <div className="compass-frame relative w-full h-full rounded-full bg-[#111] border-2 border-[#333] overflow-hidden cursor-pointer transition-all duration-300 group-hover:scale-105">
            
            {/* Image Container */}
            <div className="absolute inset-[15px] rounded-full overflow-hidden bg-[#1a1a1a]">
              {imageError ? (
                <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                  <span className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold">
                    {name.charAt(0)}
                  </span>
                </div>
              ) : (
                <Image
                  src={imageSrc}
                  alt={name}
                  width={320}
                  height={320}
                  className="object-cover w-full h-full transition-all duration-500 group-hover:scale-110"
                  onError={handleImageError}
                  priority={false}
                  unoptimized={true}
                />
              )}
            </div>

            {/* Default overlay with centered name and role */}
            <div className="default-overlay absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent text-white px-4 py-6 transition-all duration-500 group-hover:opacity-0 group-hover:translate-y-4">
              <div className="text-center">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-1 text-white">{name}</h3>
                <p className="text-[#b4ff00] text-sm sm:text-base font-medium">{role}</p>
              </div>
            </div>

            {/* Hover overlay with full details - CENTERED */}
            <div className="hover-overlay absolute inset-0 bg-gradient-to-br from-black/90 via-slate-900/55 to-black/90 text-white p-4 sm:p-6 opacity-0 translate-y-8 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 flex flex-col justify-center text-center">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 text-white">{name}</h3>
              <p className="text-[#b4ff00] text-sm sm:text-base font-semibold mb-3 uppercase tracking-wide">{role}</p>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">{bio}</p>
              
              {/* Social icons - moved up more */}
              <div className="flex gap-3 justify-center mt-2">
                {socialLinks.facebook && (
                  <a 
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon w-8 h-8 sm:w-9 sm:h-9 bg-white/20 hover:bg-[#1877f2] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 backdrop-blur-sm border border-white/10 hover:border-[#1877f2]"
                  >
                    <FacebookIcon />
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a 
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon w-8 h-8 sm:w-9 sm:h-9 bg-white/20 hover:bg-[#0077b5] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 backdrop-blur-sm border border-white/10 hover:border-[#0077b5]"
                  >
                    <LinkedInIcon />
                  </a>
                )}
                {socialLinks.github && (
                  <a 
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon w-8 h-8 sm:w-9 sm:h-9 bg-white/20 hover:bg-[#333] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 backdrop-blur-sm border border-white/10 hover:border-[#333]"
                  >
                    <GitHubIcon />
                  </a>
                )}
                {socialLinks.email && (
                  <a 
                    href={`mailto:${socialLinks.email}`}
                    className="social-icon w-8 h-8 sm:w-9 sm:h-9 bg-white/20 hover:bg-[#ea4335] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 backdrop-blur-sm border border-white/10 hover:border-[#ea4335]"
                  >
                    <EmailIcon />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Compass Frame CSS */}
      <style jsx>{`
        .compass-frame-container {
          position: relative;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .compass-frame-container:hover {
          transform: translateY(-8px);
        }
        
        .compass-frame {
          position: relative;
          background: #111;
          border: 2px solid #333;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        /* Enhanced hover shadow with #CCF301 color */
        .compass-frame:hover {
          box-shadow: 
            0 20px 60px rgba(0, 0, 0, 0.4),
            0 0 30px rgba(204, 243, 1, 0.6),
            0 0 60px rgba(204, 243, 1, 0.4),
            0 0 100px rgba(204, 243, 1, 0.2);
        }
        
        /* Compass Points using ::before pseudo-element */
        .compass-frame::before {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          background: 
            radial-gradient(circle at 50% 10%, #CCF301 3px, transparent 3px),
            radial-gradient(circle at 90% 50%, #CCF301 3px, transparent 3px),
            radial-gradient(circle at 50% 90%, #CCF301 3px, transparent 3px),
            radial-gradient(circle at 10% 50%, #CCF301 3px, transparent 3px),
            radial-gradient(circle at 75% 25%, #CCF301 2px, transparent 2px),
            radial-gradient(circle at 75% 75%, #CCF301 2px, transparent 2px),
            radial-gradient(circle at 25% 75%, #CCF301 2px, transparent 2px),
            radial-gradient(circle at 25% 25%, #CCF301 2px, transparent 2px);
          opacity: 0.7;
          animation: compass-pulse 2s ease-in-out infinite;
        }

        .compass-frame:hover::before {
          opacity: 1;
        }

        @keyframes compass-pulse {
          0%, 100% { 
            opacity: 0.7; 
            transform: scale(1); 
          }
          50% { 
            opacity: 1; 
            transform: scale(1.05); 
          }
        }
        
        .social-icon {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .social-icon::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.6s ease;
        }
        
        .social-icon:hover::before {
          left: 100%;
        }
        
        .social-icon:hover {
          color: #fff;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
        }
        
        /* Mobile responsive adjustments */
        @media (max-width: 768px) {
          .compass-frame-container:hover {
            transform: translateY(-4px);
          }
          
          .compass-frame::before {
            background: 
              radial-gradient(circle at 50% 10%, #CCF301 2.5px, transparent 2.5px),
              radial-gradient(circle at 90% 50%, #CCF301 2.5px, transparent 2.5px),
              radial-gradient(circle at 50% 90%, #CCF301 2.5px, transparent 2.5px),
              radial-gradient(circle at 10% 50%, #CCF301 2.5px, transparent 2.5px),
              radial-gradient(circle at 75% 25%, #CCF301 1.5px, transparent 1.5px),
              radial-gradient(circle at 75% 75%, #CCF301 1.5px, transparent 1.5px),
              radial-gradient(circle at 25% 75%, #CCF301 1.5px, transparent 1.5px),
              radial-gradient(circle at 25% 25%, #CCF301 1.5px, transparent 1.5px);
          }

          /* Mobile hover shadow - less intense */
          .compass-frame:hover {
            box-shadow: 
              0 15px 40px rgba(0, 0, 0, 0.3),
              0 0 20px rgba(204, 243, 1, 0.4),
              0 0 40px rgba(204, 243, 1, 0.2);
          }
        }
        
        /* Fade-in animation for cards */
        .compass-frame-container {
          opacity: 0;
          transform: translateY(30px);
          animation: fadeInUp 0.8s ease forwards;
        }
        
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Line clamp utility for bio text */
        .line-clamp-3 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
        }
      `}</style>
    </>
  );
}