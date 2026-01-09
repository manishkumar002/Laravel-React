import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [data, setData] = useState([]);
    const [editId, setEditId] = useState(null);

    const fetchData = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8000/api/contacts"
            );
            setData(response?.data?.data ?? []);
        } catch (error) {
            console.error("API Error:", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                // UPDATE
                await axios.put(
                    `http://localhost:8000/api/contacts/${editId}`,
                    { name, email, message },
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json",
                        },
                    }
                );
                alert("Data updated successfully");
            } else {
                // CREATE
                await axios.post(
                    "http://localhost:8000/api/contacts",
                    { name, email, message },
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json",
                        },
                    }
                );
                alert("Data submitted successfully");
            }

            setName("");
            setEmail("");
            setMessage("");
            setEditId(null);
            fetchData();
        } catch (error) {
            console.error("Error:", error.response?.data || error.message);
            alert("Something went wrong");
        }
    };

    const handleEdit = (item) => {
        setEditId(item.id);
        setName(item.name);
        setEmail(item.email);
        setMessage(item.message);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;

        try {
            await axios.delete(`http://localhost:8000/api/contacts/${id}`);
            alert("Deleted successfully");
            fetchData();
        } catch (error) {
            alert("Delete failed");
        }
    };

    useEffect(() => {
        AOS.init({ duration: 1000 });
        fetchData();
    }, []);

    return (
        <div className="container mb-2 mt-3 font_family">
            <div className="text-center mb-5" data-aos="fade-down">
                <h1>Test Api</h1>
                <p className="lead">
                    Have questions? We're here to help. Reach out to us anytime!
                </p>
            </div>

            <div className="row">
                <div className="col-md-6 mb-4" data-aos="fade-right">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h4 className="mb-4">Send us a Message</h4>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label>Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={name}
                                    required
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label>Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    required
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label>Message</label>
                                <textarea
                                    className="form-control"
                                    rows="5"
                                    value={message}
                                    required
                                    onChange={(e) => setMessage(e.target.value)}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-dark w-100"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                <div className="col-md-6 mb-4" data-aos="fade-left">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h4 className="mb-4">Contact Information</h4>
                        <p>
                            <strong>Address:</strong> 226003 Lucknow, Uttar
                            Pradesh
                        </p>
                        <p>
                            <strong>Email:</strong> support@shop.com
                        </p>
                        <p>
                            <strong>Phone:</strong> +91 1234567890
                        </p>
                        <p>
                            <strong>Working Hours:</strong> Mon - Sat: 9:00 AM -
                            6:00 PM
                        </p>
                        <div className="mt-4">
                            <iframe
                                title="shop-location"
                                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d770873.9604619846!2d81.14702538746494!3d26.791852756276832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1767157821701!5m2!1sen!2sin"
                                width="100%"
                                height="250"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-4">
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Message</th>
                            <th>Created Date</th>
                            <th>Updated Date</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.length ? (
                            data.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.message}</td>
                                    <td>
                                        {new Date(
                                            item.created_at
                                        ).toLocaleDateString("en-GB")}
                                    </td>
                                    <td>
                                        {new Date(
                                            item.updated_at
                                        ).toLocaleDateString("en-GB")}
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => handleEdit(item)}
                                        >
                                            Edit
                                        </button>
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-danger"
                                            onClick={() =>
                                                handleDelete(item.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center">
                                    No Data Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
