import React from 'react'
import HomeHeroSection from '../../Components/HomeHeroSection/HomeHeroSection'
import HomeGallerySection from '../../Components/HomeGallerySection/HomeGallerySection'
import HomeAboutSection from '../../Components/HomeAboutSection/HomeAboutSection'
import HomeServiceSection from '../../Components/HomeServiceSection/HomeServiceSection'
import HomeHeading from '../../Components/HomeHeading/HomeHeading'
import HomeWedingClicks from '../../Components/HomeWeddingClicks/HomeWeddingClicks'
import HomeScoring from '../../Components/HomeScoring/HomeScoring'
import HomeNews from '../../Components/HomeNews/HomeNews'
import HomeTimelessStory from '../../Components/HomeTimelessStory/HomeTimelessStory'
import PricingMain from '../../Components/PricingMain/PricingMain'
import GetInTouch from '../../Components/GetInTouch/GetInTouch'

const Home = () => {
  return (
    <div>
      <HomeHeroSection />
      <HomeGallerySection />
      <HomeTimelessStory/>
      <HomeAboutSection />
      <HomeServiceSection />
      <HomeHeading />
      <HomeWedingClicks />
      <PricingMain/>
      <HomeScoring />
      <HomeNews />
      <GetInTouch/>
    </div>
  )
}

export default Home
