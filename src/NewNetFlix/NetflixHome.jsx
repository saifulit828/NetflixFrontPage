import HomeBanner from "./HomeBanner";
import NetflixFAQ from "./NetflixFAQ";
import NetflixFooter from "./NetflixFooter";
import NetflixReason from "./NetflixReason";
import NetFlixTrend from "./NetFlixTrend";

const NetflixHome = () => {
    return( 
        <div>
             <HomeBanner/>
             <NetFlixTrend/>
             <NetflixReason/>
             <NetflixFAQ/>
             <NetflixFooter/>
        </div>
    )
}
export default NetflixHome;