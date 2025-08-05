import Banner from "../components/Banner";
import Complects from "../components/Complects";
import HeroStories from "../components/HeroStories";
import Services from "../components/Services";
import Stories from "../components/Stories";
import Widgets from "../components/Widgets";


const Home = () => {
    return (
        <div>
            <Stories />
            <HeroStories />
            <Widgets />
            <Complects />
            <Services />
            <Banner />
        </div>
    )
}

export default Home;