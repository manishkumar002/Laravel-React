import React, { useEffect } from "react";
import AOS from "aos";

export default function Service() {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const services = [
        {
            id: 1,
            title: "24/7 Customer Support",
            desc: "Our team is available 24/7 to help you with your queries and orders.",
            img: "https://www.malwarebytes.com/wp-content/uploads/sites/2/2025/06/247support_line.png",
        },
        {
            id: 2,
            title: "Easy Returns",
            desc: "Hassle-free returns and exchanges for all your purchases.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuM4AFLLqc86NiY4SxTxkTHJUuOObfTm9FeQ&s",
        },
        {
            id: 3,
            title: "Gift Wrapping",
            desc: "We provide attractive gift wrapping for your special occasions.",
            img: "https://www.swahlee.com/cdn/shop/articles/IMG_4418.jpg?v=1670300401",
        },
        {
            id: 4,
            title: "Exclusive Deals",
            desc: "Get exclusive deals and offers on our products regularly.",
            img: "https://www.shutterstock.com/image-vector/red-vector-illustration-banner-exclusive-260nw-1414144586.jpg",
        },
        {
            id: 5,
            title: "Fast Shipping",
            desc: "Receive your products quickly with our reliable shipping partners.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSneqIJHSN6x9z-0zsUQ_1swkXXfe_qp6RsTg&s",
        },
        {
            id: 6,
            title: "Secure Payments",
            desc: "Multiple secure payment options to ensure safe transactions.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxO4tktvMgoLU3aTtqk6BEi_SiA3XYY9ahwA&s",
        },
    ];

    const whyChoose = [
        {
            id: 1,
            title: "Quality Products",
            desc: "We only sell top quality products for a premium shopping experience.",
            img: "https://theincmagazine.com/wp-content/uploads/2023/09/Strategies-to-Enhance-Product-Quality-in-Manufacturing.jpg",
        },
        {
            id: 2,
            title: "Trusted Service",
            desc: "Thousands of happy customers trust our services every day.",
            img: "https://lifecircle.in/wp-content/uploads/2023/12/Card-1.svg",
        },
        {
            id: 3,
            title: "Affordable Prices",
            desc: "Get amazing products at prices that suit your budget.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWbXXszK3MqsVxTcEE_93mnzeaWNh_AIkB1w&s",
        },
    ];

    return (
        <div className="container mb-2 mt-3 font_family">
            {/* Hero Section */}
            <div className="text-center mb-5" data-aos="zoom-in">
                <h1>Our Services</h1>
                <p className="lead">
                    Explore our wide range of services designed to give you the
                    best shopping experience.
                </p>
            </div>

            {/* Services Cards */}
            <div className="row mb-5">
                {services.map((service, index) => (
                    <div
                        key={service.id}
                        className="col-md-4 mb-4"
                        data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                    >
                        <div className="card h-100 shadow-sm border-0">
                            <img
                                src={service.img}
                                className="card-img-top"
                                alt={service.title}
                                style={{ height: "250px", objectFit: "cover" }}
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">{service.title}</h5>
                                <p className="card-text">{service.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Why Choose Us Section */}
            <div className="text-center mb-5" data-aos="fade-up">
                <h2>Why Choose Us?</h2>
                <p className="mb-4">
                    We provide top-notch services to make your shopping
                    experience delightful.
                </p>
            </div>

            <div className="row mb-5">
                {whyChoose.map((item, index) => (
                    <div
                        key={item.id}
                        className="col-md-4 mb-4"
                        data-aos="zoom-in"
                    >
                        <div className="card h-100 shadow-sm border-0">
                            <img
                                src={item.img}
                                className="card-img-top"
                                alt={item.title}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">{item.title}</h5>
                                <p className="card-text">{item.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Call to Action */}
            <div className="text-center mb-5" data-aos="fade-up">
                <h3>Start Shopping Today!</h3>
                <p>
                    Experience our services and enjoy a seamless shopping
                    journey.
                </p>
                <button className="btn btn-dark btn-lg">Shop Now</button>
            </div>
        </div>
    );
}
