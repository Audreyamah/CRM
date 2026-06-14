import { useState } from "react";

import { useNavigate }
from "react-router-dom";

import api from "../services/api";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    async function login() {

        try {

            const response =
                await api.post(
                    "/auth/login",
                    {
                        email,
                        password
                    }
                );

            localStorage.setItem(
                "token",
                response.data.token
            );

            navigate("/dashboard");

        } catch {

            alert("Connexion refusée");
        }
    }

    return (

        <div>

            <h1>Connexion</h1>

            <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                    setEmail(
                        e.target.value
                    )
                }
            />

            <br />

            <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) =>
                    setPassword(
                        e.target.value
                    )
                }
            />

            <br />

            <button
                onClick={login}
            >
                Connexion
            </button>

        </div>
    );
}