// Load environment variables
require("dotenv").config();

// Import packages
const express = require("express");
const cors = require("cors");

// Initialize app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ✅ Resume API
app.post("/generate-summary", (req, res) => {
  const {
    name,
    role,
    phone,
    email,
    location,
    github,
    linkedin,
    leetcode,
    education,
    skills,
    projects,
    certifications
  } = req.body;

  // ✅ Mandatory validation
  if (!name || !role || !phone || !email || !github) {
    return res.status(400).json({ error: "Missing mandatory fields" });
  }

  // ✅ Minimum 2 projects check
  if (!projects || projects.length < 2) {
    return res.status(400).json({ error: "Minimum 2 projects required" });
  }

  // ✅ Different descriptions for projects
  const projectTemplates = [
    [
      "Designed and developed a full-stack application",
      "Implemented optimized logic and modular architecture",
      "Enhanced performance and scalability"
    ],
    [
      "Built responsive UI with modern frameworks",
      "Integrated backend APIs and handled data efficiently",
      "Improved user experience with intuitive design"
    ],
    [
      "Developed feature-rich application with clean architecture",
      "Implemented validation and error handling",
      "Ensured maintainability and code reusability"
    ]
  ];

  const projectData = projects.map((p, index) => ({
    title: p,
    description: projectTemplates[index % projectTemplates.length]
  }));

  // ✅ Final resume object
  const resume = {
    name,
    role,

    contact: {
      location,
      phone,
      email,
      github,
      linkedin,
      leetcode
    },

    education,
    skills,
    projects: projectData,
    certifications,

    // Fixed sections
    softSkills: [
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Time Management"
    ],

    declaration:
      "I hereby declare that the information provided is true to the best of my knowledge."
  };

  res.json(resume);
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});