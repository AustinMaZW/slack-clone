import express from "express";
import { ENV } from "./config/env.js";

const app = express();

app.get("/", (req, res) => {
  res.send("hello 1");
});

app.listen(ENV.PORT, () => {
  console.log("Server listening on port: ", ENV.PORT);
});
