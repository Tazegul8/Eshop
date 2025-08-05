import { Link } from "react-router-dom";

const Complects = () => {
    const complect = [
        "./images/complect/complect1.PNG",
        "./images/complect/complect2.PNG",
        "./images/complect/complect3.PNG",
    ]
    return (
        <div className="my-10 px-8">
            <h1 className="text-3xl my-8 text-gray-500">Taýýar komplektler</h1>
            <p className="text-gray-500 my-8">Haryda basyň we haryt barada giňişleýin görüň</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 justify-between">
                {complect.map((item, index) => (
                    <div className="relative" key={index}>
                    <Link to="#"><img src={item} alt="complect" className="w-full" />
                    <div className="absolute bottom-4 right-4">
                    <button className="text-gray-500 underline hover:text-black">Giňişleýin</button>
                    </div>
                    </Link>
                    </div>
                ))}
        </div>
        </div>
    )
}

export default Complects;