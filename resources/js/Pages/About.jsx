import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function About() {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const features = [
        {
            id: 1,
            title: "High Quality Products",
            desc: "We offer only top quality products to ensure customer satisfaction.",
            img: "https://img.freepik.com/premium-vector/multipurpose-product-catalog-template-design-product-showcase-catalogue-brochure_498208-728.jpg",
        },
        {
            id: 2,
            title: "Fast Delivery",
            desc: "Get your products delivered at your doorstep quickly and safely.",
            img: "https://cdn.prod.website-files.com/6798f1a5031e379d1acc0c41/687a024461e3b2e4cda43cb9_Van%20Expresss%20Open%20Graph.jpg",
        },
        {
            id: 3,
            title: "Secure Payments",
            desc: "Your payments are secure with multiple payment options.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxO4tktvMgoLU3aTtqk6BEi_SiA3XYY9ahwA&s",
        },
    ];

    return (
        <div className="container font_family">
            <h1 className="text-center mb-2 mt-3">About Our Shop</h1>

            <p className="text-center mb-3 fs-5" data-aos="fade-up">
                Welcome to our online store! We bring you the best products at
                affordable prices with fast delivery and secure payments.
            </p>

            <div className="row">
                {features.map((feature, index) => (
                    <div
                        key={feature.id}
                        className="col-md-4 mb-4"
                        data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                    >
                        <div className="card h-100 shadow-sm border-0">
                            <img
                                src={feature.img}
                                className="card-img-top"
                                alt={feature.title}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">{feature.title}</h5>
                                <p className="card-text">{feature.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-5 text-center" data-aos="zoom-in">
                <h1>Our Mission</h1>
                <p className="mx-auto fs-5" style={{ maxWidth: "600px" }}>
                    To provide high quality products with excellent service,
                    ensuring a great shopping experience for all our customers.
                </p>
            </div>
        </div>
    );
}
