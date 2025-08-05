import { Link } from "react-router-dom";


const HeroStories = () =>{
    const herocat = [
        {
            img: "./images/herocat/herocat1.jpg",
            title: "Aýratyn ýagdaýlar üçin",
            desc: "Baýramçylyklar üçin ajaýyp harytlar",
        },
        {
            img: "./images/herocat/herocat2.jpg",
            title: "Plýaž ajaýyplygy",
            desc: "Ajaýyp tomus üçin harytlar",
        },
        {
            img: "./images/herocat/herocat3.jpg",
            title: "Biziň Telegram-kanalymyz",
            desc: "Bize goşulyň we brendden sowgatly konkurslaryna gatnaşyň",
        },
    ]
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-between mt-20 mb-10 mx-10 place-items-center">
            {herocat.map((item, index) => (
                <div key={index} className="relative overflow-hidden cursor-pointer group" >
                <Link to="#"><img src={item.img} alt={item.title} className="object-cover transition-transform duration-300 group-hover:scale-110" />
                <p className="text-center text-3xl mt-10">{item.title}</p>
                <p className="text-center mt-4">{item.desc}</p>
                </Link>
                </div>
            ))}
        </div>
       
            
        
    )
}

export default HeroStories;