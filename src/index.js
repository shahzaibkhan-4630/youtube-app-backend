import dotenv from "dotenv";
import connectDB from "./db/index.js";
import dns from "dns";

dotenv.config({
  path: "./.env",
});

// Force Node to use reliable public DNS servers instead of the OS-detected one
dns.setServers(["8.8.8.8", "1.1.1.1"]);


connectDB();