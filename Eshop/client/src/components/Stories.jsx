import {Link} from "react-router-dom";

const Stories = () => {
    const menuItems = [
        {
            title: "Biziň tehnologiýamyz",
            image: "./images/story/story1.jpg",
        },
        {
            title: "Şokolad ýagdaýy",
            image: "./images/story/story2.jpg",
        },
        {
            title: "Sandallar",
            image: "./images/story/story3.jpg",
        },
        {
            title: "Egin-eşikde täzelikler",
            image: "./images/story/story4.jpg",
        },
        {
            title: "Örülen sumkalar",
            image: "./images/story/story5.jpg",
        },
        {
            title: "Erkekler üçin",
            image: "./images/story/story6.jpg",
        },
        {
            title: "Mascotte Junior",
            image: "./images/story/story7.jpg",
        },
        {
            title: "Junior",
            image: "./images/story/story8.jpg",
        },
    ];

    return (
        <div className="w-full overflow-x-auto">
            <div className="flex flex-wrap md:flex-nowrap gap-10 px-4 py-20 min-w-full">
                {menuItems.map((item, index) => (
                    <Link to="#" key={index} className="flex flex-col items-center text-center min-w-[80px] flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-40 h-40 rounded-full object-contain mb-4" />
                        <span className="text-gray-700">{item.title}</span>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Stories;