import Footer from "./Footer";
import HomeBanner from "./HomeBanner";
import HomeFaq from "./HomeFaq";
import HomeReason from "./HomeReason";
import Trend from "./Trend";

const Home2 = () => {
    return (
        <section>
             {/* HomeBanner */}
            <HomeBanner/>
            {/* Trend Section */}
            <Trend/>
            {/* Home Reason */}
            <HomeReason/>
            {/* Home Faq */}
            <HomeFaq/>
            {/* footer */}
            <Footer/>
        </section>
    )
}
export default Home2;