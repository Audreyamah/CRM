require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/authRoutes");
const clientRoutes = require("./routes/clientRoutes");

console.log("authRoutes =", authRoutes);
console.log("clientRoutes =", clientRoutes);

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/clients",
    require("./routes/clientRoutes")
);

app.listen(
    process.env.PORT,
    () => {
        console.log(
            "Serveur démarré sur le port",
            process.env.PORT
        );
    }
);