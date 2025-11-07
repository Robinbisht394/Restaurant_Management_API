import express from "express";

const app = express();
import env from "dotenv";
import cors from "cors";
env.config();

import dbConnection from "./Database/dbConnection.js";
import menuRoutes from "./Routes/menuRoutes.js";
import customerRoutes from "./Routes/customerRoutes.js";
import orderRoutes from "./Routes/orderRoutes.js";

// middleware to convert json body
app.use(cors());
app.use(express.json());

// call the db connection

dbConnection(process.env.URI);

app.use("/api/v1/menu", menuRoutes);
app.use("/api/v1/customer", customerRoutes);
app.use("/api/v1/orders", orderRoutes);
app.post("/upload", upload.single("image"), async (req, res) => {
  console.log(req.file);

  try {
    const result = uploadToCloudinary(req.file.path);
    fs.unlinkSync(req.file.path);
    res.json({ url: result.url, message: "file uploaded" });
  } catch (err) {
    console.log("file upload failed", err);
  }
});

app.listen(process.env.PORT, () => {
  console.log("server started at 5000");
});
