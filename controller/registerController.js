const pool = require("../db/pool");
const generatePassword = require("../lib/passwordUtils").generatePassword

async function registerGet(req, res) {
    return res.render("authenticate", {type: "register"});
}

async function registerPost(req, res) {
    const {email, username, password} = req.body;
    try {
        const {salt, hash} = generatePassword(password);
        await pool.query("INSERT INTO users(email, username, hash, salt) VALUES($1, $2, $3, $4)", [email, username, hash, salt]);
        return res.redirect("/");
    }
    catch (err) {
        console.log("Error while registering in: ", err);
        res.status(500).json({ message: "Internal Server Error!"});
    }
}

module.exports = {
    registerGet,
    registerPost
}