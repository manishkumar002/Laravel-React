import React, { useEffect } from "react";
import AOS from "aos";

export default function Home() {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const products = [
        {
            id: 1,
            name: "Wireless Headphones",
            price: "$120",
            img: "https://images.unsplash.com/opengraph/1x1.png?mark=https%3A%2F%2Fimages.unsplash.com%2Fopengraph%2Flogo.png&mark-w=64&mark-align=top%2Cleft&mark-pad=50&h=630&w=1200&blend=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1484704849700-f032a568e944%3Fcrop%3Dfaces%252Cedges%26h%3D630%26w%3D1200%26blend%3D000000%26blend-mode%3Dnormal%26blend-alpha%3D10%26mark-w%3D750%26mark-align%3Dmiddle%252Ccenter%26mark%3Dhttps%253A%252F%252Fimages.unsplash.com%252Fopengraph%252Fsearch-input.png%253Fw%253D750%2526h%253D84%2526txt%253Dmusic%252Bheadphones%2526txt-pad%253D80%2526txt-align%253Dmiddle%25252Cleft%2526txt-color%253D%252523000000%2526txt-size%253D40%2526txt-width%253D660%2526txt-clip%253Dellipsis%2526auto%253Dformat%2526fit%253Dcrop%2526q%253D60%26auto%3Dformat%26fit%3Dcrop%26q%3D60%26ixid%3DM3wxMjA3fDB8MXxzZWFyY2h8Nnx8bXVzaWMlMjBoZWFkcGhvbmVzfGVufDB8fHx8MTc2Njk4OTkxN3ww%26ixlib%3Drb-4.1.0&blend-w=1&auto=format&fit=crop&q=60",
        },
        {
            id: 2,
            name: "Smart Watch",
            price: "$90",
            img: "https://www.casio.com/content/casio/locales/in/en/products/watches/_jcr_content/root/responsivegrid/carousel_copy_203272_1183096080/item_1751438614716.casiocoreimg.jpeg/1754545362731/desktop-1920x816-casio-dot-com.jpeg",
        },
        {
            id: 3,
            name: "Gaming Mouse",
            price: "$45",
            img: "https://i.ytimg.com/vi/sPNkhN3Or7k/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBw7kuhYz4GMlrxfoULJsdwg7Re2Q",
        },
        {
            id: 4,
            name: "Bluetooth Speaker",
            price: "$60",
            img: "https://static.vecteezy.com/system/resources/thumbnails/071/645/259/small/black-wireless-bluetooth-earphones-in-hand-isolated-on-white-background-clipping-path-included-in-file-photo.jpeg",
        },
        {
            id: 5,
            name: "Laptop Backpack",
            price: "$80",
            img: "https://redhorns.in/cdn/shop/files/BP015_3.jpg?v=1705673245&width=2000",
        },
        {
            id: 6,
            name: "DSLR Camera",
            price: "$500",
            img: "https://proedu.com/cdn/shop/articles/What-Is-DSLR-_Digital_Single-Lens_Reflex_-in-photography-Photography-Fundamentals-Blog-PRO-EDU.jpg?crop=center&height=1200&v=1703274723&width=1200",
        },
        {
            id: 7,
            name: "Oneplus-15 Launch",
            price: "$60",
            img: "https://static.toiimg.com/thumb/msid-125303111,imgsize-13358,width-400,resizemode-4/oneplus-15-launch.jpg",
        },
        {
            id: 8,
            name: "Wireless Headphone",
            price: "$80",
            img: "https://5.imimg.com/data5/QF/WB/MY-5823005/wireless-headphone-500x500.jpg",
        },
        {
            id: 9,
            name: "Neckband",
            price: "$500",
            img: "https://m.media-amazon.com/images/I/5131kHwZ23L.jpg",
        },
    ];

    return (
        <div className="container font_family ">
            <h1 className="text-center mb-2 mt-3">Shop Our Products</h1>

            {/* Slider */}
            <div
                id="productCarousel"
                className="carousel slide mb-3"
                data-bs-ride="carousel"
            >
                <div className="carousel-inner">
                    {products.slice(0, 3).map((product, index) => (
                        <div
                            key={product.id}
                            className={`carousel-item ${
                                index === 0 ? "active" : ""
                            }`}
                        >
                            <img
                                src={product.img}
                                className="d-block w-100 rounded"
                                alt={product.name}
                                style={{ height: "400px", objectFit: "cover" }}
                            />
                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                                <h5>{product.name}</h5>
                                <p>{product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#productCarousel"
                    data-bs-slide="prev"
                >
                    <span
                        className="carousel-control-prev-icon"
                        aria-hidden="true"
                    ></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#productCarousel"
                    data-bs-slide="next"
                >
                    <span
                        className="carousel-control-next-icon"
                        aria-hidden="true"
                    ></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            {/* Product Cards */}
            <div className="row">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="col-md-4 mb-4"
                        data-aos="fade-up"
                    >
                        <div className="card h-100 shadow-sm border-0">
                            <img
                                src={product.img}
                                className="card-img-top"
                                alt={product.name}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text">{product.price}</p>
                                <button className="btn btn-dark w-50">
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
