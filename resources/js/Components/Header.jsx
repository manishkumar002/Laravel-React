import React from "react";
import { Link } from "@inertiajs/react";

export default function Header() {
    return (
        <header className="headerNev">
            <img
                src="https://static.vecteezy.com/system/resources/thumbnails/023/177/445/small/mall-logo-is-marketing-shopping-sales-business-and-company-logo-on-white-background-illustration-vector.jpg"
                style={{ height: "50px", width: "50px" }}
            />
            <nav>
                <Link className="linkNev" href="/">
                    Home
                </Link>

                <Link className="linkNev" href="/about">
                    About
                </Link>

                <Link className="linkNev" href="/service">
                    Service
                </Link>

                <Link className="linkNev" href="/contact">
                    Test-Controller
                </Link>
                <Link className="linkNev" href="/test-api">
                    Test-Api
                </Link>
            </nav>
        </header>
    );
}
