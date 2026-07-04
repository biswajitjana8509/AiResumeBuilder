import React from 'react'
import Banner from '../components/home/Banner'
import Herosection from '../components/home/Herosection'
import Features from '../components/home/Features'
import Testimonial from '../components/home/Testimonial'
import CallToAction from '../components/home/CallToAction'
import Footer from '../components/home/Footer'
const Home = () => {
  return (
    <div>
      <Banner/>
      <Herosection/>
      <Features/>
      <Testimonial/>
      <CallToAction/>
      <Footer/>
    </div>
  )
}

export default Home
