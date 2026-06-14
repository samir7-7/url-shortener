import { app } from "./app.js";
import connectDB from "./db/index.js";

connectDB()
  .then(() => {
    const PORT = process.env.PORT || 3000;
    app
      .on("error", (error) => {
        console.error("Server error:", error);
      })
      .listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
      });
  })
  .catch((error) => {
    console.error("Error starting the server:", error);
  });
