import {
    useEffect,
    useState
}
from "react";

import api
from "../services/api";

import Navbar
from "../components/Navbar";

export default function Clients() {

    const [clients, setClients] =
        useState([]);

    async function loadClients() {

        const response =
            await api.get(
                "/clients"
            );

        setClients(
            response.data
        );
    }

    async function deleteClient(id) {

        await api.delete(
            `/clients/${id}`
        );

        loadClients();
    }

    useEffect(() => {

        loadClients();

    }, []);

    return (

        <div>

            <Navbar />

            <h1>
                Liste Clients
            </h1>

            <table border="1">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        clients.map(
                            (client) => (

                                <tr
                                    key={
                                        client.id
                                    }
                                >

                                    <td>
                                        {client.id}
                                    </td>

                                    <td>

                                        {
                                            client.firstname
                                        }

                                        {" "}

                                        {
                                            client.lastname
                                        }

                                    </td>

                                    <td>
                                        {
                                            client.email
                                        }
                                    </td>

                                    <td>

                                        <button
                                            onClick={() =>
                                                deleteClient(
                                                    client.id
                                                )
                                            }
                                        >
                                            Supprimer
                                        </button>

                                    </td>

                                </tr>
                            )
                        )
                    }

                </tbody>

            </table>

        </div>
    );
}