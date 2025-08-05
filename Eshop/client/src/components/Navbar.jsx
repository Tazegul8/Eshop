import { useState } from "react";
import { Link } from "react-router-dom";
import categories from "../data/categories";
import DropdownMenuItem from "./DropdownMenuItem";

const Navbar = () =>{
const [hovered, setHovered] = useState(false);

    return (
        <div className="absolute inset-0">
            <Link to="/" className={`flex justify-center py-6
            ${hovered ? "bg-white" : "bg-transparent text-white"}`} >
            <img src="./images/logo/logo.svg" alt="logo" className="h-10"/></Link>
            
            <nav className={`flex justify-center
            ${ hovered ? "bg-white text-black" : "bg-transparent text-white"}`}>
                {categories.map((category, index) => (
                    <DropdownMenuItem key={index} title={category.title} href={category.href} 
                    subMenu={category.subMenu} setHovered={setHovered} hovered={hovered} />
                ))}
            </nav>
        </div>
    )
}



export default Navbar;