import "dotenv/config";
import connectDB from "../db/database.js";
import Profile from "../models/Profile.js";
import Skill from "../models/Skill.js";
import Project from "../models/Project.js";
import Education from "../models/Education.js";
import Certification from "../models/Certification.js";
import Experience from "../models/Experience.js";
import { portfolioSeed } from "../data/portfolioSeed.js";

const seedPortfolio = async () => {
  const connected = await connectDB();
  if (!connected) {
    console.error("Cannot seed MongoDB: MONGODB_URI is not configured or unreachable.");
    process.exit(1);
  }

  try {
    await Promise.all([
      Profile.deleteMany({}),
      Skill.deleteMany({}),
      Project.deleteMany({}),
      Education.deleteMany({}),
      Certification.deleteMany({}),
      Experience.deleteMany({}),
    ]);

    await Profile.create(portfolioSeed.profile);
    await Skill.insertMany(portfolioSeed.skills);
    await Project.insertMany(portfolioSeed.projects);
    await Education.insertMany(portfolioSeed.education);
    await Certification.insertMany(portfolioSeed.certifications);

    console.log("MongoDB seeded successfully with Shraddha Dhanwate's portfolio data.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedPortfolio();
