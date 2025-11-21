import React from 'react'
import HomeBanner from './HomeBanner';
import Trend from './Trend';
import { HomeReason } from './HomeReason';
import { HomeFaq } from './HomeFaq';
import { Footer } from './Footer';

const Home = () => {
  return (
    <section>
        {/* homeBanner */}
        <HomeBanner/>
        {/* Home sldier */}
        <Trend/>
        {/* home Reason */}
        <HomeReason/>
        {/* Home faq  */}
        <HomeFaq/>
        {/* footer */}
        <Footer/>
    </section>
  )
}

export default Home;