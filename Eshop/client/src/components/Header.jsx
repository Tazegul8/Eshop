import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Header = ({ onSearchChange, currentSearchTerm }) => {
    const slides = [
        "./images/slider/slider1.jpg",
        "./images/slider/slider2.jpg",
        "./images/slider/slider3.jpg",
    ]

        const [current, setCurrent] = useState(0);

        const nextSlide = () => {
            setCurrent((prev) => (prev+1) % slides.length);
        };

        const prevSlide = () => {
            setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
        };

        useEffect(() => {
            const interval = setInterval(()=> {
                setCurrent((prev) => (prev+1) % slides.length);
            }, 4000);

            return () => clearInterval(interval);
        }, [slides.length]);

        const handleInputChange = (e) => {
        onSearchChange(e.target.value); 
    };
    
    return (
        <header>
            <div className="flex bg-black text-white justify-between px-8 py-1">
                <span>Aşgabat</span>
                <span>Final Sale -60% çenli</span>
                <span>+993 12 12 12 12</span>
            </div>
            <div className="flex justify-between px-8 py-4 border bg-gray-100 sticky top-0 z-50 ">
            <div className="flex">
            <Link to="/" className="mx-6"><img src="./images/logo/logo.svg" alt="logo" className="h-10" /></Link>
            <Link to="/" className="mx-6"><img src="./images/logo/logo-junior.svg" alt="logo-junior" className="h-10" /></Link>
            <Link to="/" className="mx-6"><img src="./images/logo/logo-lite.svg" alt="logo-lite" className="h-10" /></Link>
            </div>
            <nav className="flex items-center">
                <div className="flex-grow max-w-sm mx-10">
                <input type="text" placeholder="Harydy gözle..." value={currentSearchTerm}
                    onChange={handleInputChange} className="w-full p-2 border border-gray-300 
                    rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                {/* <Link to="#" className="mx-5"><img src="./images/icons/search.png" alt="search" className="h-8" /></Link> */}
                <Link to="#" className="mx-5" ><img src="./images/icons/user.png" alt="user" className="h-8" /></Link>
                <Link to="#" className="mx-5"><img src="./images/icons/like.png" alt="like" className="h-8" /></Link>
                <Link to="#" className="relative mx-5"><img src="./images/icons/cart.png" alt="cart" className="h-8" />
                <span className="absolute -top-2 -right-3 bg-red-600 text-white 
                    text-xs rounded-full px-2 py-0.5">0</span></Link>
            </nav>
            </div>
            <div className="relative w-full h-[700px] md:h-[900px] overflow-hidden">
                <div className="flex w-full h-full transition-transform duration-1000 ease-in-out" 
                style={{transform:`translateX(-${current*100}%)`}}> 
                {slides.map((src, index) => (
                    <img key={index} src={src} alt="slider" className="h-full w-full object-cover" />
                ))}
                </div>
                <>
                <Navbar />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-20">
                    <Link to="/women" className="bg-white text-gray-500 w-60 mr-4 py-3 px-10 text-2xl hover:text-black">Aýallar üçin</Link>
                    <Link to="/men" className="bg-white text-gray-500 w-60 py-3 px-10 text-2xl hover:text-black">Erkekler üçin</Link>
                </div> 
                <button onClick={prevSlide} className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                </button>
                <button onClick={nextSlide} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/50 text-white text-2xl p-2 rounded-full hover:bg-black/70 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
                </button>                   
                </>
              
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                    {slides.map((_, index) => (
                        <button key={index} onClick={() => setCurrent(index)} className={`w-3 h-3 rounded-full ${index === current ? "bg-white" : "bg-white/50"}`} />
                    ))}
                </div>
                   
            </div>
        </header>
    )
}

export default Header;