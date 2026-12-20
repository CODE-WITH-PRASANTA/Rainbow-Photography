import React from 'react'
import WonderfullCopule from '../../Components/WonderfullCopule/WonderfullCopule'
import OurOrganization from '../../Components/OurOrganization/OurOrganization'
import PhotoSection from '../../Components/PhotoSection/PhotoSection'
import GetInTouch from '../../Components/GetInTouch/GetInTouch'
import AboutBreadcrumb from '../../Components/AboutBreadcrumb/AboutBreadcrumb'

const About = () => {
  return (
    <div>
        
      <AboutBreadcrumb/>
      <WonderfullCopule/>
      <OurOrganization/>
      <PhotoSection/>
      <GetInTouch/>
    
      </div>
  )
}

export default About