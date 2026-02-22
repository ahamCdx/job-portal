const jobsData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Remote",
    type: "Full Time",
    salary: "₹10–15 LPA",
    description: "React developer with 2+ years experience"
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Meta",
    location: "Bangalore",
    type: "Internship",
    salary: "₹30k/month",
    description: "Figma + design systems"
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "Amazon",
    location: "Hyderabad",
    type: "Full Time",
    salary: "₹12–18 LPA",
    description: "Node.js, APIs, and databases"
  },
  {
    id: 4,
    title: "Full Stack Developer",
    company: "Microsoft",
    location: "Remote",
    type: "Full Time",
    salary: "₹15–22 LPA",
    description: "React + Node full stack role"
  },
  {
    id: 5,
    title: "Mobile App Developer",
    company: "Flipkart",
    location: "Bangalore",
    type: "Full Time",
    salary: "₹8–12 LPA",
    description: "Flutter or React Native experience"
  },
  {
    id: 6,
    title: "Data Analyst",
    company: "Swiggy",
    location: "Bangalore",
    type: "Full Time",
    salary: "₹6–10 LPA",
    description: "SQL, Excel, and dashboards"
  },
  {
    id: 7,
    title: "Software Engineer",
    company: "Infosys",
    location: "Pune",
    type: "Full Time",
    salary: "₹4–6 LPA",
    description: "Java and problem-solving skills"
  },
  {
    id: 8,
    title: "Web Developer",
    company: "TCS",
    location: "Chennai",
    type: "Full Time",
    salary: "₹3–5 LPA",
    description: "HTML, CSS, JavaScript basics"
  },
  {
    id: 9,
    title: "DevOps Engineer",
    company: "Netflix",
    location: "Remote",
    type: "Full Time",
    salary: "₹18–25 LPA",
    description: "AWS, CI/CD pipelines"
  },
  {
    id: 10,
    title: "Machine Learning Engineer",
    company: "OpenAI",
    location: "Remote",
    type: "Full Time",
    salary: "₹20–30 LPA",
    description: "Python, ML models, data pipelines"
  },
  {
    id: 11,
    title: "Product Manager",
    company: "Uber",
    location: "Bangalore",
    type: "Full Time",
    salary: "₹18–24 LPA",
    description: "Product lifecycle and roadmap planning"
  },
  {
    id: 12,
    title: "QA Engineer",
    company: "Zoho",
    location: "Chennai",
    type: "Full Time",
    salary: "₹5–7 LPA",
    description: "Manual and automation testing"
  },
  {
    id: 13,
    title: "Game Developer",
    company: "Unity",
    location: "Remote",
    type: "Full Time",
    salary: "₹10–14 LPA",
    description: "C# and game mechanics"
  },
  {
    id: 14,
    title: "Cloud Engineer",
    company: "Oracle",
    location: "Mumbai",
    type: "Full Time",
    salary: "₹12–18 LPA",
    description: "Cloud infrastructure and services"
  },
  {
    id: 15,
    title: "Cyber Security Analyst",
    company: "IBM",
    location: "Pune",
    type: "Full Time",
    salary: "₹8–13 LPA",
    description: "Security monitoring and threat analysis"
  },
  {
    id: 16,
    title: "Business Analyst",
    company: "Deloitte",
    location: "Gurgaon",
    type: "Full Time",
    salary: "₹7–11 LPA",
    description: "Requirements gathering and analysis"
  },
  {
    id: 17,
    title: "Digital Marketing Executive",
    company: "Byju’s",
    location: "Bangalore",
    type: "Full Time",
    salary: "₹4–6 LPA",
    description: "SEO, SEM, and social media"
  },
  {
    id: 18,
    title: "Content Writer",
    company: "Medium",
    location: "Remote",
    type: "Part Time",
    salary: "₹40k/month",
    description: "Technical and blog writing"
  },
  {
    id: 19,
    title: "HR Recruiter",
    company: "Wipro",
    location: "Hyderabad",
    type: "Full Time",
    salary: "₹3–5 LPA",
    description: "Hiring and onboarding"
  },
  {
    id: 20,
    title: "Data Scientist",
    company: "Paytm",
    location: "Noida",
    type: "Full Time",
    salary: "₹14–20 LPA",
    description: "Data modeling and analytics"
  },
  {
    id: 21,
    title: "Blockchain Developer",
    company: "Polygon",
    location: "Remote",
    type: "Full Time",
    salary: "₹15–25 LPA",
    description: "Smart contracts and Web3"
  },
  {
    id: 22,
    title: "AI Research Intern",
    company: "NVIDIA",
    location: "Pune",
    type: "Internship",
    salary: "₹45k/month",
    description: "AI research and experimentation"
  },
  {
    id: 23,
    title: "System Administrator",
    company: "Accenture",
    location: "Bangalore",
    type: "Full Time",
    salary: "₹6–9 LPA",
    description: "Server and network management"
  },
  {
    id: 24,
    title: "Technical Support Engineer",
    company: "Freshworks",
    location: "Chennai",
    type: "Full Time",
    salary: "₹4–6 LPA",
    description: "Customer support and troubleshooting"
  },
  {
    id: 25,
    title: "SEO Specialist",
    company: "Zomato",
    location: "Delhi",
    type: "Full Time",
    salary: "₹5–8 LPA",
    description: "Search optimization strategies"
  },
  {
    id: 26,
    title: "AR/VR Developer",
    company: "Meta",
    location: "Remote",
    type: "Full Time",
    salary: "₹16–22 LPA",
    description: "AR/VR app development"
  },
  {
    id: 27,
    title: "Technical Writer",
    company: "GitHub",
    location: "Remote",
    type: "Full Time",
    salary: "₹10–14 LPA",
    description: "Developer documentation"
  },
  {
    id: 28,
    title: "Startup Intern",
    company: "YC Startup",
    location: "Remote",
    type: "Internship",
    salary: "₹25k/month",
    description: "Generalist startup role"
  },
  {
    id: 29,
    title: "React Developer",
    company: "Razorpay",
    location: "Bangalore",
    type: "Full Time",
    salary: "₹9–14 LPA",
    description: "React, hooks, and performance optimization"
  },
  {
    id: 30,
    title: "Python Developer",
    company: "Stripe",
    location: "Remote",
    type: "Full Time",
    salary: "₹12–18 LPA",
    description: "Backend services in Python"
  }
];

export default jobsData;
