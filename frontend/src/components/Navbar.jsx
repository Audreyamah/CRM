import {
    Link
} from "react-router-dom";

export default function Navbar() {

    return (

        <nav>

            <Link to="/dashboard">
                Dashboard
            </Link>

            {" | "}

            <Link to="/clients">
                Clients
            </Link>

            {" | "}

            <Link to="/clients/add">
                Ajouter
            </Link>

        </nav>

    );
}