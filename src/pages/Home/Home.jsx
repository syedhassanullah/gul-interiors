
import About from '../../components/About/About'
import Hero from '../../components/Hero/Hero'
// import { Element } from 'react-scroll'


import './Home.css'
import Contact from '../../components/Contact/Contact'
// import Footer from '../../shared/Footer/Footer'
import ServiceUpdate from '../../components/Services/ServiceUpdate'
import Gellary from '../../components/Gellary/Gellary'
import Process from '../../components/Process/Process'
// https://homeinteriordesigner.pk/flooring-karachi
// https://grandinteriors.com.pk/
import ServicesSection from '../../components/Services/small Service/ServicesSection'
import TrustStrip from '../../components/Trust-Strip/TrustStrip'
import RecentProjects from '../../components/RecentProjects/RecentProjects'
import CounterSection from '../../components/CounterSection/CounterSection'
import ClientStories from '../../components/ClientStories/ClientStories'

// import Services from '../../components/Services/Services'



const Home = () => {
    return (
        <>
            <Hero />
            <TrustStrip />
            {/* <Element name="about"> */}
            <ServicesSection />
            <About />
            {/* </Element> */}
            <Process />
            <RecentProjects/>
            <CounterSection/>
            <ClientStories/>
            <ServiceUpdate />
            <Gellary />
            {/* <Services/> */}
            <Contact />
            {/* <Footer/> */}
        </>
    )
}

export default Home