const pool = require("../db/pool");

async function checkAuthenticated(req, res, next) {
    if (req.session && req.session.userId) {
        try {
            const {rows} = await pool.query("SELECT * FROM users WHERE user_id = $1", [req.session.userId]);
            console.log(rows);
            if (rows.length == 0) {
                return res.status(401).json({message: "User doesn't exist anymore.."});
            }
            const user = rows[0];
            req.user = user;
            next();
        }
        catch (err) {
            console.log(err);
            return res.status(500).json({message: "Internal server error!"});
        }
    }
    else {
        return res.status(401).json({message: "You are not authenticated."});
    }
}

module.exports = checkAuthenticated;