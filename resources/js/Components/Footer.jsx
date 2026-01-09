import React from "react";

export default function Footer() {
    return (
        <footer style={styles.footer}>
            <p>© 2025 Soft Infotech Solutions</p>
        </footer>
    );
}

const styles = {
    footer: {
        marginTop: "40px",
        padding: "15px",
        textAlign: "center",
        background: "#f1f1f1",
    },
};
