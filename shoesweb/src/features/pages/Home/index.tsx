import LandingHero from '../../sections/LandingHero';
import BestSellers from '../../sections/BestSellers';
import OurCategories from '../../sections/OurCategories';
import NewArrivals from '../../sections/NewArrivals';
import CommentReating from '../../sections/CommentReating';
import ArticlesResources from '../../sections/ArticlesResources';


const HomePage = () => {
    return (
        <div>
                <LandingHero />
                <BestSellers />
                <OurCategories />
                <NewArrivals />
                <CommentReating/>
                <ArticlesResources/>
        </div>
    )
}
export default HomePage;