export const portfolioSeed = {
  profile: {
    name: "Shraddha Dhanwate",
    title:
      "Computer Science & Engineering Graduate | Aspiring Data Analyst | AI/ML Enthusiast",
    about:
      "I am a Computer Science and Engineering graduate specializing in Artificial Intelligence. I have a good understanding of Python programming, MySQL, Power BI and Advanced Excel. I have practical exposure to data analysis, data cleaning, data visualization, machine learning and NLP through academic projects. I am a quick learner with an interest in solving real-world problems and exploring new technologies. I am interested in entry-level opportunities in Software Engineering, Data Analytics, Data Science and AI/ML.",
    email: "dhanwateshraddha5@gmail.com",
    phone: "+91 9022100982",
    location: "Pune, Maharashtra, India",
    profileImage: "/profile.jpg",
    resumeUrl: "/resume.pdf",
    githubUrl: "https://github.com/Shraddha-dhanwate",
    linkedinUrl: "https://linkedin.com/in/shraddhadd26/",
    portfolioUrl: "",
  },

  skills: [
    // Programming Languages
    { name: "Python", category: "Programming Languages", order: 1, isVisible: true },
    { name: "MySQL", category: "Programming Languages", order: 2, isVisible: true },
    { name: "HTML", category: "Programming Languages", order: 3, isVisible: true },
    { name: "CSS", category: "Programming Languages", order: 4, isVisible: true },
    { name: "JavaScript", category: "Programming Languages", order: 5, isVisible: true },

    // Data Analysis
    { name: "Pandas", category: "Data Analysis", order: 6, isVisible: true },
    { name: "NumPy", category: "Data Analysis", order: 7, isVisible: true },
    { name: "Data Cleaning", category: "Data Analysis", order: 8, isVisible: true },
    { name: "Data Visualization", category: "Data Analysis", order: 9, isVisible: true },
    { name: "ETL", category: "Data Analysis", order: 10, isVisible: true },
    { name: "Statistical Analysis", category: "Data Analysis", order: 11, isVisible: true },
    {
      name: "Exploratory Data Analysis (EDA)",
      category: "Data Analysis",
      order: 12,
      isVisible: true,
    },

    // Database
    { name: "MySQL", category: "Database", order: 13, isVisible: true },

    // Visualization Tools
    { name: "Power BI", category: "Visualization Tools", order: 14, isVisible: true },
    { name: "Matplotlib", category: "Visualization Tools", order: 15, isVisible: true },
    {
      name: "Advanced Microsoft Excel",
      category: "Visualization Tools",
      order: 16,
      isVisible: true,
    },
    { name: "Tableau", category: "Visualization Tools", order: 17, isVisible: true },

    // Data Science
    { name: "Pandas", category: "Data Science", order: 18, isVisible: true },
    { name: "NumPy", category: "Data Science", order: 19, isVisible: true },
    { name: "Matplotlib", category: "Data Science", order: 20, isVisible: true },
    { name: "Seaborn", category: "Data Science", order: 21, isVisible: true },
    { name: "Data Preprocessing", category: "Data Science", order: 22, isVisible: true },
    { name: "Feature Engineering", category: "Data Science", order: 23, isVisible: true },

    // AI Tools
    { name: "ChatGPT", category: "AI Tools", order: 24, isVisible: true },
    { name: "Microsoft Copilot", category: "AI Tools", order: 25, isVisible: true },
    { name: "Gemini", category: "AI Tools", order: 26, isVisible: true },
    { name: "Prompt Engineering", category: "AI Tools", order: 27, isVisible: true },

    // Development Tools and Platforms
    {
      name: "Jupyter Notebook",
      category: "Development Tools and Platforms",
      order: 28,
      isVisible: true,
    },
    {
      name: "VS Code",
      category: "Development Tools and Platforms",
      order: 29,
      isVisible: true,
    },
    {
      name: "Git",
      category: "Development Tools and Platforms",
      order: 30,
      isVisible: true,
    },
    {
      name: "OpenCV",
      category: "Development Tools and Platforms",
      order: 31,
      isVisible: true,
    },
    {
      name: "MediaPipe",
      category: "Development Tools and Platforms",
      order: 32,
      isVisible: true,
    },
    {
      name: "Linux (Basics)",
      category: "Development Tools and Platforms",
      order: 33,
      isVisible: true,
    },
  ],

  projects: [
    {
      title: "AI for Legal Case Outcome Prediction",
      slug: "ai-for-legal-case-outcome-prediction",
      shortDescription:
        "AI-based application to predict Indian legal case outcomes using NLP, InLegalBERT, LangChain, Hugging Face, and Streamlit with user authentication and role-based access.",
      description:
        "Developed an AI-based application to predict Indian legal case outcomes using NLP and InLegalBERT. Performed text preprocessing, feature extraction and classification to generate case predictions. Integrated LangChain, Hugging Face and Streamlit. Implemented user authentication and role-based access.",
      technologies: [
        "Python",
        "Scikit-learn",
        "Pandas",
        "NLP",
        "InLegalBERT",
        "LangChain",
        "Hugging Face",
        "Streamlit",
      ],
      features: [
        "Developed an AI-based application to predict Indian legal case outcomes using NLP and InLegalBERT.",
        "Performed text preprocessing, feature extraction and classification to generate case predictions.",
        "Integrated LangChain, Hugging Face and Streamlit.",
        "Implemented user authentication and role-based access.",
      ],
      githubUrl:
        "https://github.com/Shraddha-dhanwate/AI-for-Legal-Case-Outcome-Prediction-",
      liveUrl: "",
      category: "NLP & AI",
      featured: true,
      order: 1,
      isPublished: true,
    },
    {
      title: "Potato Disease Detection System",
      slug: "potato-disease-detection-system",
      shortDescription:
        "CNN-based deep learning model using TensorFlow to detect and classify potato leaf diseases from images into seven categories.",
      description:
        "Developed a CNN-based deep learning model using TensorFlow to detect and classify potato leaf diseases from images into seven categories. Applied image preprocessing and classification techniques. Designed the system to support early disease detection and help reduce crop losses.",
      technologies: ["Python", "TensorFlow", "CNN", "Image Classification"],
      features: [
        "Developed a CNN-based deep learning model using TensorFlow to detect and classify potato leaf diseases from images into seven categories.",
        "Applied image preprocessing and classification techniques.",
        "Designed the system to support early disease detection and help reduce crop losses.",
      ],
      githubUrl: "https://github.com/Shraddha-dhanwate/Potato-Disease-Detection",
      liveUrl: "",
      category: "Deep Learning",
      featured: true,
      order: 2,
      isPublished: true,
    },
    {
      title: "Sign Language Recognition System",
      slug: "sign-language-recognition-system",
      shortDescription:
        "Real-time sign language recognition system using OpenCV, MediaPipe, and machine learning models for gesture classification.",
      description:
        "Developed a real-time sign language recognition system using OpenCV and machine learning models. Implemented data preprocessing, feature extraction and gesture classification. Enabled real-time gesture predictions.",
      technologies: [
        "Python",
        "OpenCV",
        "Machine Learning",
        "Computer Vision",
        "MediaPipe",
      ],
      features: [
        "Developed a real-time sign language recognition system using OpenCV and machine learning models.",
        "Implemented data preprocessing, feature extraction and gesture classification.",
        "Enabled real-time gesture predictions.",
      ],
      githubUrl:
        "https://github.com/Shraddha-dhanwate/Sign-Language-Recognition-System",
      liveUrl: "",
      category: "Computer Vision",
      featured: true,
      order: 3,
      isPublished: true,
    },
  ],

  education: [
    {
      degree: "Diploma in Computer Engineering",
      fieldOfStudy: "Computer Engineering",
      institution: "Marathwada Mitra Mandal Polytechnic",
      location: "Thergaon, Pune",
      yearLabel: "2023",
      description: "",
      order: 1,
      isVisible: true,
    },
    {
      degree: "Bachelor of Technology (B.Tech)",
      fieldOfStudy: "Computer Science & Engineering (Artificial Intelligence)",
      institution: "PCET Nutan College of Engineering and Research",
      location: "Talegaon Dabhade",
      yearLabel: "2026",
      specialization: "Artificial Intelligence",
      description: "",
      order: 2,
      isVisible: true,
    },
  ],

  certifications: [
    {
      title: "Data Analysis Course",
      issuer: "Fortune Cloud Technologies, Pune",
      year: "",
      status: "In Progress",
      credentialId: "",
      credentialUrl: "",
      certificateImage: "",
      description: "",
      order: 1,
      isVisible: true,
    },
    {
      title:
        "Complete Data Science, Machine Learning, Deep Learning and NLP Bootcamp",
      issuer: "",
      year: "",
      status: "",
      credentialId: "",
      credentialUrl: "",
      certificateImage: "",
      description: "",
      order: 2,
      isVisible: true,
    },
    {
      title: "Agentic AI Workshop",
      issuer: "",
      year: "",
      status: "",
      credentialId: "",
      credentialUrl: "",
      certificateImage: "",
      description: "",
      order: 3,
      isVisible: true,
    },
    {
      title: "Python for Data Science",
      issuer: "",
      year: "2026",
      status: "In Progress",
      credentialId: "",
      credentialUrl: "",
      certificateImage: "",
      description: "",
      order: 4,
      isVisible: true,
    },
    {
      title: "Data Science and Amazon Web Services",
      issuer: "",
      year: "",
      status: "",
      credentialId: "",
      credentialUrl: "",
      certificateImage: "",
      description: "",
      order: 5,
      isVisible: true,
    },
  ],

  experiences: [],
};
