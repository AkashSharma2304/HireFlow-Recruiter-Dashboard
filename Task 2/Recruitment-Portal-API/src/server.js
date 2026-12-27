require("dotenv").config();
const express = require("express");
const cors = require("cors");
const applicationRoutes = require("./routes/applicationRoutes");
const requestLogger = require("./middleware/requestLogger");
const app = express();
app.use(requestLogger);
app.use(cors());
app.use(express.json());

app.use("/api/applications", applicationRoutes);
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Internal Server Error"
    });
});
const PORT = process.env.PORT || 5000;

app.get("/",(req , res)=>{
    res.send("Recruitment Portal API is running")
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});