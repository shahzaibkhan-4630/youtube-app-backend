// import dotenv from "dotenv";
// import connectDB from "./db/index.js";
// import dns from "dns";
// import app from "./app.js";

// dotenv.config({
//   path: "./.env",
// });

// // Force Node to use reliable public DNS servers instead of the OS-detected one
// dns.setServers(["8.8.8.8", "1.1.1.1"]);

// connectDB()
//   .then(() => {
//     const server = app.listen(process.env.PORT || 3000, () => {
//       console.log("Server is running on port", process.env.PORT);
//     });

//     server.on("error", (err) => {
//       console.error("Server error:", err);
//     });
//   })
//   .catch((err) => {
//     console.log("MongoDB connection failed", err);
//   });

import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./db/index.js";
import dns from "dns";
import app from "./app.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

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