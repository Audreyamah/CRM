import { useState }
from "react";

import { useNavigate }
from "react-router-dom";

import Navbar
from "../components/Navbar";

import api
from "../services/api";

export default function ClientForm() {

    const navigate =
        useNavigate();

    const [form, setForm] =
        useState({

            firstname: "",
            lastname: "",
            email: "",
            phone: "",
            company: ""
        });

    async function save() {

        await api.post(
            "/clients",
            form
        );

        navigate(
            "/clients"
        );
    }

    return (

        <div>

            <Navbar />

            <h1>
                Nouveau Client
            </h1>

            <input
                placeholder="Prénom"
                onChange={(e) =>
                    setForm({
                        ...form,
                        firstname:
                            e.target.value
                    })
                }
            />

            <br />

            <input
                placeholder="Nom"
                onChange={(e) =>
                    setForm({
                        ...form,
                        lastname:
                            e.target.value
                    })
                }
            />

            <br />

            <input
                placeholder="Email"
                onChange={(e) =>
                    setForm({
                        ...form,
                        email:
                            e.target.value
                    })
                }
            />

            <br />

            <input
                placeholder="Téléphone"
                onChange={(e) =>
                    setForm({
                        ...form,
                        phone:
                            e.target.value
                    })
                }
            />

            <br />

            <input
                placeholder="Entreprise"
                onChange={(e) =>
                    setForm({
                        ...form,
                        company:
                            e.target.value
                    })
                }
            />

            <br />

            <button
                onClick={save}
            >
                Enregistrer
            </button>

        </div>
    );
}