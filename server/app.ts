import cors from "cors";
import express from "express";
import contactRoutes from "./routes/contact.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", (req, res) => {
    res.send("Welcome to the Contact Management API");
})

app.use("/api", contactRoutes);

export default app;