import profileImage from "./assets/1715256165239.jpg";

export const portfolioData = {
  personal: {
    name: "Aman Bhiradkar",
    title: "BTech CSE & Cybersecurity Student",
    university: "Symbiosis Skills and Professional University",
    summary:
      "Hello! I'm Aman Bhiradkar, a Computer Science Engineering and Cybersecurity student at Symbiosis Skills and Professional University. I'm a curious and passionate web developer with experience in C++, HTML, CSS, and learning MongoDB & AI. I love building creative, real-world projects and I enjoy solving problems, designing interfaces, and writing clean code. Let's build something amazing together!",
    email: "amanbhiradkar@gmail.com",
    github: "https://github.com/ronnie625",
    linkedin: "https://www.linkedin.com/in/aman-bhiradkar-4a6778278/",

    profileImage: profileImage,
  },

  skills: [
    { name: "C", icon: "code" },
    { name: "C++", icon: "code-2" },
    { name: "Python", icon: "file-code" },
    { name: "Java", icon: "coffee" },
    { name: "HTML & CSS", icon: "layout" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React JS", icon: "atom" }
  ],

  projects: [
    {
      id: 1,
name: "ATS-ZSBDD: Automated Test Sheet Generator",
description:
  "A fast and constraint-driven test generation system powered by ZSBDD for producing optimized, valid, and unique exam forms.",
technologies: ["Python", "ZSBDD", "pandas", "BDD (dd)", "CSV"],
repoLink: "https://github.com/ronnie625",
liveDemo: null

    }
  ],

  education: [
    {
      id: 1,
      degree: "BTech in Computer Science Engineering",
      institution: "Symbiosis Skills and Professional University",
      percentage: "7.37 CGPA",
      period: "2025 - Present (2nd Year)"
    },
    {
      id: 2,
      degree: "12th Standard",
      institution: "SNBP Junior College",
      percentage: "62%",
      period: "2020 - 2022"
    },
    {
      id: 3,
      degree: "10th Standard",
      institution: "SNBP International School",
      percentage: "72%",
      period: "2019 - 2020"
    }
  ],

  certifications: [
    {
      id: 1,
      name: "Cybersecurity for Beginners",
      issuer: "Udemy Course",
      description:
        "Covers network security, firewalls, ethical hacking fundamentals, cyber threats, prevention strategies, and best practices for online security.",
      certificateLink:
        "https://www.udemy.com/certificate/UC-ca6dc7ab-8afc-42fb-975e-e0a1fafed272/",
      icon: "award"
    },
    {
      id: 2,
      name: "Beginning of C++ Programming",
      issuer: "Udemy",
      description:
        "Covers object-oriented programming (OOP), file handling, exception handling, and advanced C++ features.",
      certificateLink:
        "https://www.udemy.com/certificate/UC-ccd79cb9-f1ff-4774-a2fe-9d03478e8c69/",
      icon: "award"
    }
  ],

  hobbies: [
    {
      id: 1,
      name: "Gym & Fitness",
      skills:
        "Enhances discipline, consistency, self-motivation, and overall well-being",
      icon: "dumbbell"
    },
    {
      id: 2,
      name: "Editing Videos",
      skills:
        "Creativity, storytelling, attention to detail, and technical editing skills",
      icon: "clapperboard"
    }
  ]
};
