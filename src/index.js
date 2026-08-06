import 'dotenv/config'
import connectDB from "./db/index.js";
import dns from "dns";
import app from "./app.js";

// Force Node to use reliable public DNS servers instead of the OS-detected one
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log("Server is running on port", PORT);
    });

    server.on("error", (err) => {
      console.error("Server error:", err);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed", err);
  });
