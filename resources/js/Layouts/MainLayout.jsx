import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

export default function MainLayout({ children }) {
    return (
        <>
            <Header />

            <main style={{ minHeight: "80vh", padding: "20px" }}>
                {children}
            </main>

            <Footer />
        </>
    );
}
