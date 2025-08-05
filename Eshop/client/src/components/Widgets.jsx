import { Link } from "react-router-dom";

const Widgets = () =>{
    const widgetItems = [
        "./images/widget/widget1.webp",
        "./images/widget/widget2.webp",
        "./images/widget/widget3.webp",
        "./images/widget/widget4.webp",
        "./images/widget/widget5.webp",
        "./images/widget/widget6.webp",
        "./images/widget/widget7.webp",
        "./images/widget/widget8.webp",
        "./images/widget/widget9.webp",
        "./images/widget/widget10.webp",
    ]
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 justify-between mt-20 mb-20 mx-10 place-items-center">
            {widgetItems.map((item) => (
                <Link to="#" className="relative h-[400px] w-full overflow-hidden group"><img src={item} alt="widget" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-full bg-black bg-opacity-40 flex justify-center 
                transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white text-2xl py-4 font-semibold">@mascotte_shoes</p>
                </div>
                </Link>
            ))}
            <button className="bg-white border border-black mt-10 py-2 px-10 text-2xl col-span-5 justify-center hover:bg-[#8F1837] hover:border-[#8F1837] hover:text-white">Ginişleýin</button>
        </div>
       
            
        
    )
}

export default Widgets;