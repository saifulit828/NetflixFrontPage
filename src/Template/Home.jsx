import React from 'react'
import HomeBanner from './HomeBanner';
import Layout from './Layout';
import MenuSec from './MenuSec';
import UserProvider from './UserProvider';
import UserGet from './UserGet';

const Home = () => {
  return (
      <Layout>
          {/* home banner */}
          <HomeBanner/>
          {/* Menu section */}
          <MenuSec/>
          <UserProvider>
                <UserGet/>
            </UserProvider>
      </Layout>
  )
}

export default Home;