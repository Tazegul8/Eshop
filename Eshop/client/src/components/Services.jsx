import { Link } from "react-router-dom";

const Services = () => {
    const services = [
        {
            title: "Bonuslar we arzanladyşlar",
            img: "./images/service/service1.png",
            desc: "Onlaýn töleg töläniňizde we 500 manatdan köp sargyt edeniňizde mugt eltip berýäris",
            button: "Müşderi programmasy",
        },
        {
            title: "Çalt eltip berme",
            img: "./images/service/service2.png",
            desc: "Müşderi programmamyza goşulyň - ýörite bonuslar we ýeňillikler size garaşýar!",
            button: "Eltip bermek",
        },
        {
            title: "Onlaýn töleg",
            img: "./images/service/service3.png",
            desc: "Web sahypasynda onlaýn zakaz ediň we töläň, size amatly töleg usulyny saýlaň",
            button: "Töleg",
        },
        {
            title: "Garantiýa we yzyna gaýtarma",
            img: "./images/service/service4.png",
            desc: "Aýakgaplara 30 gün kepillik we 7 günüň içinde täze harytlary yzyna gaýtarma",
            button: "Yzyna gaýtarma",
        },
    ]
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 items-center justify-between my-40 px-10">
            {services.map((item, index) => (
                <div key={index}>
                <h1 className="text-3xl text-gray-500">{item.title}</h1>
                <img src={item.img} alt={item.title} className="w-40" />
                <p className="my-6">{item.desc}</p>
                <Link to="#" className="text-[#8F1837]">{item.button}</Link>
            </div>
            ))}
        </div>
    )
}

export default Services;