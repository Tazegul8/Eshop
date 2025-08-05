import { Link } from "react-router-dom";

const DropdownMenuItem = ({title, href, subMenu, setHovered, hovered}) => {
    const hasSubMenu = subMenu && subMenu.length>0;
    
    return (
        <div className="group"  onMouseEnter={()=>hasSubMenu && setHovered(true)}
        onMouseLeave={()=>hasSubMenu && setHovered(false)}>
            <Link to={href || "#"} className={`block mx-6 py-4
            ${hovered ? "group-hover:border-b-[3px] group-hover:border-black" : "text-white"}`}>
                {title}
                {hasSubMenu && (
                    <svg className="ml-1 -mr-1 h-4 w-4 inline-block transform 
                    group-hover:rotate-180 transition-transform duration-200" 
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M19 9l-7 7-7-7" />
                    </svg>
                )}
            </Link>
            {hasSubMenu && (
                <div className="absolute left-0 w-screen bg-white border-t
                py-6 px-20 opacity-0 group-hover:opacity-100 invisible
                group-hover:visible transition duration-300 ease-out z-50">
                    <div className="flex justify-between">
                    {subMenu.map((item, index) => (
                        <div key={index}>
                            <Link to={item.href || "#"} className="font-semibold
                            text-gray-400" > 
                                {item.name}
                                </Link>
                                <ul className="mt-2 space-y-1">
                                {item.subItems?.map((subItem, subIndex) => (
                                    <li key={subIndex}>
                                    <Link to={subItem.href || "#"} className="text-black hover:text-gray-700" >
                                        {subItem.label}
                                    </Link></li>
                    ))}
                                </ul>
                            </div>
                    ))}
                    </div>
                    
                </div>
            )}
        </div>
    )
}

export default DropdownMenuItem;