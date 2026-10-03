require("dotenv").config();

const express = require("express");
const app = express();

const dataRouter = require("./routes/dataRouter");

const path = require("path");
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); //to enable express to read data from forms

app.use("/", dataRouter);

const PORT = process.env.port || 3000;
app.listen(PORT, (error) => {
    if (error) {throw error};
    console.log(`App is listening on port ${PORT}`);
})