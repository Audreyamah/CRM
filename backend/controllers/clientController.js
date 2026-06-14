const db = require("../config/db");

exports.getAll = (req, res) => {

    db.query(
        "SELECT * FROM clients",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
};
exports.create = (req, res) => {

    const {
        firstname,
        lastname,
        email,
        phone,
        company
    } = req.body;

    db.query(
        `
        INSERT INTO clients
        (
            firstname,
            lastname,
            email,
            phone,
            company
        )
        VALUES (?,?,?,?,?)
        `,
        [
            firstname,
            lastname,
            email,
            phone,
            company
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message:
                "Client créé"
            });
        }
    );
};
exports.delete = (req, res) => {

    db.query(
        "DELETE FROM clients WHERE id=?",
        [req.params.id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message:
                "Client supprimé"
            });
        }
    );
};