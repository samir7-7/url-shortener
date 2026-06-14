import express from "express";

const app = express();

app.use(
  express.json({
    limit: "16kb",
  }),
);
app.use(
  express.urlencoded({
    limit: "16kb",
    extended: true,
  }),
);
app.use(express.static("public"));

import urlRoutes from "./routes/url.routes.js";

app.use("/api/v1/url", urlRoutes);

export { app };
