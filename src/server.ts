import dotenv from "dotenv";
dotenv.config(); // <-- must be first

import app from "./app";
import connectDB from "./config/db.config";

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
