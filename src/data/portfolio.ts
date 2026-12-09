export const profile = {
  name: "Ganji Manogna",
  initials: "GM",
  role: "Software Developer",
  location: "Telangana, India",
  availability: "Open to fresher opportunities",
  preferredRoles: "Hyderabad and remote",
  introduction: "I build web applications and explore how machine learning can solve practical problems, from spotting manipulated videos to making appointments by voice.",
  about: "My background in computer science and data science shapes how I approach a project. I’m interested in the whole process, from understanding the data and choosing a model to building an interface someone can actually use.",
  email: "manumanogna1955@gmail.com",
  github: "https://github.com/GanjiManogna",
  linkedin: "https://www.linkedin.com/in/manognaganji19/",
} as const;

export const education = [
  {
    degree: "B.Tech in Computer Science and Data Science",
    college: "Gokaraju Rangaraju Institute of Engineering and Technology",
    location: "Bachupally, Hyderabad",
    start: { label: "September 2023", date: "2023-09" },
    end: { label: "June 2026", date: "2026-06" },
    cgpa: "9.16/10",
  },
  {
    degree: "Diploma in Computer Engineering",
    college: "Kamala Nehru Polytechnic College for Women",
    location: "Nampally, Hyderabad",
    start: { label: "September 2020", date: "2020-09" },
    end: { label: "April 2023", date: "2023-04" },
    cgpa: "9.54/10",
  },
] as const;

export const school = { cgpa: "10/10" } as const;

export const resume = {
  href: "/Manogna_Ganji_Resume.pdf",
  filename: "Manogna_Ganji_Resume.pdf",
} as const;
