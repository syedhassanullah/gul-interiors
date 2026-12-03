import './About.css'
// import aboutImage from '../../assets/images/about.webp'
// import aboutImage1 from '../../assets/images/about1.webp'
// import aboutImage2 from '../../assets/images/about2.webp'
// import aboutImage3 from '../../assets/images/about3.webp'
// import aboutImage4 from '../../assets/images/about4.webp'
// import aboutImage5 from '../../assets/images/about5.webp'
// import aboutImage6 from '../../assets/images/about6.webp'
// import aboutImage7 from '../../assets/images/about7.webp'
// import { useState, useEffect } from 'react'
// import { AnimatePresence, motion } from 'framer-motion'
import { IoArrowForward } from 'react-icons/io5'

import { FiCheckCircle } from "react-icons/fi";
import { Link } from 'react-router-dom'

const aboutPoints = [
    "Modern false ceilings and decorative wall panels",
    "Flooring, blinds, wallpapers and custom finishes",
    "A skilled team focused on precision and reliability"
];

const About = () => {

    // const aboutimages = [
    //     { image: aboutImage },
    //     { image: aboutImage1 },
    //     { image: aboutImage2 },
    //     { image: aboutImage3 },
    //     { image: aboutImage4 },
    //     { image: aboutImage5 },
    //     { image: aboutImage6 },
    //     { image: aboutImage7 }
    // ]


    // const [currentIndex, setCurrentIndex] = useState(0);

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setCurrentIndex(prevIndex => (prevIndex + 1) % aboutimages.length)
    //     }, 4000);
    //     return () => clearInterval(interval)
    // }, [aboutimages.length]);

    // const { image: currentImage } = aboutimages[currentIndex];


    return (
        <div className='about'>
        <div id="about" className="half-bg   section-padding">
            <div >
                <div className='container about-content'>

                    <div className="intro">
                        <p className="eyebrow">About Gul Interiors</p>
                        <div className=" heading">
                            <h1>Crafted with precision. Built to inspire.</h1>
                        </div>
                        <p className="lede">
                            Gul Interiors is a leading name in modern wall and ceiling design, delivering high-quality interior finishes for residential, commercial and industrial spaces.
                        </p>

                        <div className="about-points">
                            {aboutPoints.map((point, index) => (
                                <div className="about-point" key={index}>
                                    <FiCheckCircle className="check-icon" />
                                    <p>{point}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className='primaryBtn2'><Link to='/about' >Learn More About Us <IoArrowForward /> </Link>  </button>
                </div>
            </div>
        </div>
        </div>
    )
}

export default About;