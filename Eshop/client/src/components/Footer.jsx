import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <>
        <section className="mx-8 my-20">
            <div className="flex mb-20">
            <Link to="/" className="mx-6"><img src="./images/logo/logo.svg" alt="logo" className="h-10" /></Link>
            <Link to="/" className="mx-6"><img src="./images/logo/logo-junior.svg" alt="logo-junior" className="h-10" /></Link>
            <Link to="/" className="mx-6"><img src="./images/logo/logo-lite.svg" alt="logo-lite" className="h-10" /></Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mx-6">
                <div className="display-block">
                    <h1 className="text-xl mb-4">Hyzmatlar</h1>
                    <ul className="text-gray-600 space-y-4">
                    <li><Link to="#">Eltip bermek</Link></li>
                    <li><Link to="#">Töleg</Link></li>
                    <li><Link to="#">Yzyna gaýtarma</Link></li>
                    <li><Link to="#">Garantiýa</Link></li>
                    <li><Link to="#">Bölekleýin töleg</Link></li>
                    <li><Link to="#">Peýdaly bolup biler</Link></li>
                    <li><Link to="#">Sargydyň statusy</Link></li>
                    <li><Link to="#">Programmany ýüklemek</Link></li>
                    <li><Link to="#">Sowgatlyk kartlary</Link></li>
                    </ul>
                </div>
                <div className="mx-6">
                    <h1 className="text-xl mb-4">Kompaniýa</h1>
                    <ul className="text-gray-600 space-y-4">
                    <li><Link to="#">Brend barada</Link></li>
                    <li><Link to="#">Kolleksiýalar</Link></li>
                    <li><Link to="#">Salonlaryň salgysy</Link></li>
                    <li><Link to="#">Täzelikler we aksiýalar</Link></li>
                    <li><Link to="#">Müşderi programmasy</Link></li>
                    <li><Link to="#">Wakansiýalar</Link></li>
                    <li><Link to="#">Kontaktlar</Link> </li> 
                    </ul>
                </div>
                <div className="space-y-3 w-40">
                    <h1 className="text-xl mb-4">Mascotte sosial torda</h1>
                    <p>Täzelenmeleri yzarlaň, konkurslara gatnaşyň, teswir ýazyň</p>
                    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-2 justify-between">
                        <Link to="#"><img src="./images/logo/vk-logo.png" alt="vk-logo" className="w-10 h-10 fill-gray" /></Link>
                        <Link to="#"><img src="./images/logo/te-logo.webp" alt="vk-logo" className="w-10 h-10 fill-red-500" /></Link>
                        <Link to="#"><img src="./images/logo/Zen_logo.png" alt="vk-logo" className="w-10 h-10 text-red-500" /></Link>
                        <Link to="#"><img src="./images/logo/ok-logo.png" alt="vk-logo" className="w-10 h-10 text-red-500" /></Link>
                    </div>
                </div>
                <div className="col-span-2 space-y-8 z-left-10">
                    <p className="mb-4"><Link to="#" className="underline">Müşderi programmasyna</Link> goşulyň we iň amatly teklipleri alyň, 
                        täzelikler we wakalar barada öwreniň, 
                        satyn alyşlara sarp edip boljak bonuslary toplaň, ilkinji boluň</p>
                        <label htmlFor="" className="flex h-10 w-full">
                        <input type="text" placeholder="Elektron salgyňyz" className="border-b border-gray-300 w-full py-2" />
                        <button><img src="./images/strelok.png" alt="strelok" className="max-h-10 border-b border-gray-300 py-2 w-10"/></button>
                        </label>
                        
                        <p><input type="checkbox" className="mr-2 w-4 h-4" />Tassyklamak bilen, <Link to="#" className="underline">gizlinlik ýörelgeleriniň</Link> şertlerine razy bolýarsyňyz.</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                            <img src="./images/app-qr.png" alt="app-qr" className="row-span-2"/>
                            <p className="col-span-3">Programmany ýükläň we APP1000 promo kody bilen ilkinji sargyt üçin 100 manat alyň</p>
                            <Link to="#"><img src="./images/logo/google-play-badge.svg" alt="google-play-badge" className="h-10 w-full" /></Link>
                            <Link to="#"><img src="./images/logo/apple-store-badge.svg" alt="apple-store-badge" className="h-10 w-full" /></Link>
                            <Link to="#"><img src="./images/logo/app-gallery-badge.svg" alt="app-gallery-badge" className="h-10 w-full" /></Link>

                        </div>
                </div>
            </div>
            
        </section>
        <div className="flex justify-between text-xl bg-gray-100 h-10 space-x-10 px-6 py-8 items-center">
            <p>© 2009–2025 MASCÓTTE. Ähli hukuklar goralan</p>
            <div className="flex text-gray-500">
            <Link to="#" className="border-gray-300 border-r px-8 hover:text-black">Maslahat berilýän tehnologiýalar</Link>
            <Link to="#" className="border-gray-300 border-r px-8 hover:text-black">Howpsuzlyk syýasaty</Link>
            <Link to="#" className="border-gray-300 border-r px-8 hover:text-black">Ulanyjy ylalaşygy</Link>
            <Link to="#" className="hover:text-black px-8">Ofert şertnamasy</Link>
            </div>
        </div>
    </>
    )
}

export default Footer;