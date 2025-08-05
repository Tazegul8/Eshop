const Banner = () => {
    return (
        <div className="mb-10 relative">
            <img src="./images/banner.jpg" alt="banner" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <button className="bg-gray-300 text-white py-3 px-20 text-2xl col-span-5 justify-center hover:bg-[#8F1837] hover:border-[#8F1837] hover:text-white">Giňişleýin</button>
            </div>
            
        </div>
    )
}

export default Banner;