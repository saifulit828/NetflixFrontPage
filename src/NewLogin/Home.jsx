import FAQ from "./FAQ";
import Footer from "./Footer";
import HomeBanner from "./HomeBanner";
import Reason from "./Reason";
import Treand from "./Treand";
// import Trend2 from "./Trend2";

const Home = () => {
    return (
        <section>
              {/*banner  */}
              <HomeBanner/>
              {/* Trend */}
              <Treand/>
              {/* <Trend2/> */}
              {/* Reason */}
              <Reason/>
              {/* Faq  */}
              <FAQ/>
              {/* footer */}
              <Footer/>
        </section>
    )
}
export default Home;