const pool = require("../db/pool");
const validatePassword = require('../lib/passwordUtils').validatePassword;
//need to build authenticate ejs

async function loginGet(req, res) {
    res.render("authenticate", {type: "login"});
}

async function loginPost(req, res) {
    const {email, username, password} = req.body;
    try {
        const {rows} = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
        if (rows.length == 0) return res.status(401).json({ message: "Invalid username or password." });
        const user = rows[0];
        const isMatch = validatePassword(password, user.hash, user.salt);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid username or password." });
        }
        console.log(req.session);
        req.session.userId = user.user_id;
        console.log("Authentication successful!");
        res.redirect("/");
    }
    catch (err) {
        console.log("Error while logging in: ", err);
        res.status(500).json("Internal server error.");
    }
}

module.exports = {
    loginGet,
    loginPost
}