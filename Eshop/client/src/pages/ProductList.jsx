import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import categoriesData from "../data/categories";

    const ProductList = ({ searchTerm }) =>{
        const { category, subMenu, subItem } = useParams();
        let productsToDisplay = products;

        if(searchTerm) {
            productsToDisplay = products.filter(product=> product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase()));
        } else {
        productsToDisplay = products.filter((product) => {
        const matchesCategory = !category || product.category === category;
        const matchesSubMenu = !subMenu || product.subMenu === subMenu;
        const matchesSubItem = !subItem || product.subItem === subItem;
        
        return matchesCategory && matchesSubMenu && matchesSubItem;
        });
        }

        let pageTitle = " ";

    const currentMainCategory = categoriesData.find(cat => cat.href.replace('/', '') === category);

    if (currentMainCategory) {
        pageTitle = currentMainCategory.title;
        if (subMenu) {
            const currentSubMenu = currentMainCategory.subMenu?.find(sm => sm.href.endsWith(`/${subMenu}`));
            if (currentSubMenu) {
                pageTitle += ` / ${currentSubMenu.name}`; 

                if (subItem) {
                    const currentSubItem = currentSubMenu.subItems?.find(si => si.href.endsWith(`/${subItem}`));
                    if (currentSubItem) {
                        pageTitle += ` / ${currentSubItem.label}`;
                    }
                }
            }
        }

        if (searchTerm) {
        pageTitle = ` "${searchTerm}" boýunça gözlegiň netijesi`; 
    }
        
        return (
            <div>
            <h1 className="text-3xl font-bold text-center my-6">{pageTitle}</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
                {productsToDisplay.length > 0 ? (
                    productsToDisplay.map((item) => (
                        <div key={item.id} className="border p-2 group shadow-md rounded-lg">
                            <Link to={`/${item.category}/${item.subMenu}/${item.subItem}/${item.id}`}>
                                <div className="relative overflow-hidden">
                                    <img src={item.image} alt={item.title}
                                        className="w-full object-cover transform transition-transform duration-300 group-hover:scale-105"/>
                                    <button className="absolute bottom-4 right-4 bg-white px-6 py-2 text-gray-700
                                        opacity-0 text-base border border-gray-300 group-hover:opacity-100 hover:text-black
                                        transition-opacity duration-300 rounded-md">
                                        Sebede <span className="ml-1">+</span>
                                    </button>
                                </div>
                                <p className="mt-4 text-center text-lg font-semibold">{item.title}</p>
                            </Link>
                            <p className="mt-2 text-center text-xl font-bold text-red-700">{item.price} manat</p>
                        </div>
                    ))
                ) : (
                    <p className="col-span-full text-center text-xl text-gray-600 py-10">
                        Bu kategoriýa boýunça haryt tapylmady.
                    </p>
                )}
            </div>
            </div>
        )
    }
}

export default ProductList;