import express from "express";
import dotenv from "dotenv";
dotenv.config({ path: process.env.NODE_ENV === "development" ? ".env.development" : ".env" });

const PORT = process.env.NODE_PORT || 8080;

const app = express();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
