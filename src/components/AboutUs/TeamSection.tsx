"use client";

import TeamCard from "./TeamCard";


// Data with fixed image paths and social links
const mentors = [
  {
    name: "Mr. Kay Kao",
    role: "Instructor",
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/mentor-1.png",
    socialLinks: {
      facebook: "https://facebook.com/kaykao",
      linkedin: "https://linkedin.com/in/kaykao", 
      github: "https://github.com/kaykao",
      email: "kay.kao@codecompass.com"
    }
  },
  {
    name: "Mr. Sreng Chipor",
    role: "Instructor", 
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/mentor-2.jpg",
    socialLinks: {
      facebook: "https://facebook.com/srengchipor",
      linkedin: "https://linkedin.com/in/srengchipor",
      github: "https://github.com/srengchipor", 
      email: "sreng.chipor@codecompass.com"
    }
  },
];

const coreTeam = [
  {
    name: "Mr. Panharoth",
    role: "Full-Stack Developer",
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/team-leader.jpg",
    socialLinks: {
      facebook: "https://facebook.com/panharoth",
      linkedin: "https://linkedin.com/in/panharoth",
      github: "https://github.com/panharoth",
      email: "panharoth@codecompass.com"
    }
  },
  {
    name: "Mr. Rotha", 
    role: "Full-Stack Developer",
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/ratha.jpg",
    socialLinks: {
      facebook: "https://facebook.com/rotha",
      linkedin: "https://linkedin.com/in/rotha",
      github: "https://github.com/rotha",
      email: "rotha@codecompass.com"
    }
  },
  {
    name: "Ms. Bunvarn",
    role: "Full-Stack Developer", 
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/bunvarn.jpg",
    socialLinks: {
      facebook: "https://facebook.com/bunvarn",
      linkedin: "https://linkedin.com/in/bunvarn",
      github: "https://github.com/bunvarn",
      email: "bunvarn@codecompass.com"
    }
  },
  {
    name: "Mr. Devit",
    role: "Full-Stack Developer",
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.", 
    image: "/team-members-img/devit.jpg",
    socialLinks: {
      facebook: "https://facebook.com/devit",
      linkedin: "https://linkedin.com/in/devit",
      github: "https://github.com/devit",
      email: "devit@codecompass.com"
    }
  },
  {
    name: "Mr. Kimsang",
    role: "Full-Stack Developer",
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/kimsang.jpg", 
    socialLinks: {
      facebook: "https://facebook.com/kimsang",
      linkedin: "https://linkedin.com/in/kimsang",
      github: "https://github.com/kimsang",
      email: "kimsang@codecompass.com"
    }
  },
  {
    name: "Ms. Raksmey",
    role: "Full-Stack Developer",
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/raksmey.jpg",
    socialLinks: {
      facebook: "https://facebook.com/raksmey", 
      linkedin: "https://linkedin.com/in/raksmey",
      github: "https://github.com/raksmey",
      email: "raksmey@codecompass.com"
    }
  },
  {
    name: "Mr. Narong",
    role: "Full-Stack Developer", 
    bio: "Former Google Senior Engineer with 15+ years experience in algorithms and machine learning. PhD in Computer Science from Stanford.",
    image: "/team-members-img/narong.jpg",
    socialLinks: {
      facebook: "https://facebook.com/narong",
      linkedin: "https://linkedin.com/in/narong",
      github: "https://github.com/narong",
      email: "narong@codecompass.com"
    }
  },
];

export default function TeamSection() {
  return (

    <section className="text-black dark:text-white py-12 sm:py-16 mb-8 sm:mb-16">\
    
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#b4ff00] mb-3 sm:mb-4">Meet Our Team</h3>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            The brilliant minds behind CodeCompass – mentors and innovators
            dedicated to revolutionizing coding education.
          </p>
        </div>

        {/* Mentors */}
        <div className="mb-12 sm:mb-16">
          <h4 className="text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8 text-center text-[#D7FC4A]">
            Our Mentors
          </h4>
          {/* Desktop & Tablet: 2 columns, Mobile: 1 column */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 justify-items-center max-w-4xl mx-auto">
            {mentors.map((mentor, idx) => (
              <TeamCard key={idx} {...mentor} />
            ))}
          </div>
        </div>

        {/* Core Team */}
        <div className="mb-12 sm:mb-16">
          <h4 className="text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8 text-center text-[#D7FC4A]">
            Our Core Team
          </h4>
          
          {/* Leader - Always centered */}
          <div className="flex justify-center mb-8 sm:mb-12">
            <TeamCard {...coreTeam[0]} />
          </div>
          
          {/* Other team members - Match mentor spacing */}
          <div className="space-y-8 sm:space-y-12">
            {/* Desktop/Tablet: 3 columns with same gap as mentors, Mobile: 1 column */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 justify-items-center max-w-6xl mx-auto">
              {coreTeam.slice(1).map((member, idx) => (
                <TeamCard key={idx} {...member} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}