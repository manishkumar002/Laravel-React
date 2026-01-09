import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useForm } from "@inertiajs/react";

export default function Contact({ contacts }) {
    const [editId, setEditId] = useState(null);

    const {
        data,
        setData,
        post,
        put,
        delete: destroy,
        processing,
        errors,
        reset,
    } = useForm({
        name: "",
        email: "",
        message: "",
    });

    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    // CREATE / UPDATE
    const handleSubmit = (e) => {
        e.preventDefault();

        if (processing) return;

        if (editId) {
            put(`/contact/${editId}`, {
                onSuccess: () => {
                    reset();
                    setEditId(null);
                },
            });
        } else {
            post("/contact", {
                onSuccess: () => reset(),
            });
        }
    };

    // EDIT
    const handleEdit = (item) => {
        setEditId(item.id);
        setData({
            name: item.name,
            email: item.email,
            message: item.message,
        });
    };

    // DELETE
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete?")) {
            destroy(`/contact/${id}`);
        }
    };

    return (
        <div className="container mb-2 mt-3 font_family">
            {/* Hero */}
            <div className="text-center mb-5" data-aos="fade-down">
                <h1>Test Controller</h1>
                <p className="lead">Have questions? We're here to help.</p>
            </div>

            <div className="row">
                {/* Form */}
                <div className="col-md-6 mb-4" data-aos="fade-right">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h4 className="mb-4">
                            {editId ? "Update Message" : "Send Message"}
                        </h4>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label>Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                />
                                {errors.name && (
                                    <small className="text-danger">
                                        {errors.name}
                                    </small>
                                )}
                            </div>

                            <div className="mb-3">
                                <label>Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                />
                                {errors.email && (
                                    <small className="text-danger">
                                        {errors.email}
                                    </small>
                                )}
                            </div>

                            <div className="mb-3">
                                <label>Message</label>
                                <textarea
                                    className="form-control"
                                    rows="5"
                                    value={data.message}
                                    onChange={(e) =>
                                        setData("message", e.target.value)
                                    }
                                />
                                {errors.message && (
                                    <small className="text-danger">
                                        {errors.message}
                                    </small>
                                )}
                            </div>

                            <button
                                type="submit"
                                className="btn btn-dark w-100"
                                disabled={processing}
                            >
                                {processing
                                    ? "Please wait..."
                                    : editId
                                    ? "Update"
                                    : "Submit"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Info */}
                <div className="col-md-6 mb-4" data-aos="fade-left">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h4>Contact Information</h4>
                        <p>
                            <strong>Address:</strong> Lucknow, UP
                        </p>
                        <p>
                            <strong>Email:</strong> support@shop.com
                        </p>
                        <p>
                            <strong>Phone:</strong> +91 1234567890
                        </p>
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

            {/* Table */}
            <table className="table table-bordered mt-4">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Message</th>
                        <th>Created</th>
                        <th>Updated</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.length ? (
                        contacts.map((item) => (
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
                                        className="btn btn-primary btn-sm"
                                        onClick={() => handleEdit(item)}
                                    >
                                        Edit
                                    </button>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(item.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="8" className="text-center">
                                No Data Found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
