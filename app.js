require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const pgPool = require("./db/pool.js")

const dataRouter = require("./routes/dataRouter");
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); //to enable express to read data from forms
app.use(express.json());

//creating session
app.use(session({
    store: new pgSession({
        pool: pgPool,
        tableName: 'user_sessions',
        createTableIfMissing: true,
    }),
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {maxAge: 24*60*60*1000}
}))

app.use("/", dataRouter);

const PORT = process.env.port || 3000;
app.listen(PORT, (error) => {
    if (error) {throw error;}
    console.log(`App is listening on port ${PORT}`);
})