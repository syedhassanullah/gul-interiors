import React from 'react'

import './RecentProjects.css'
import { IoArrowForward } from 'react-icons/io5'

function RecentProjects() {
    return (
        <>
            <div className='RecentProjects section-padding'>
                <div className='container'>
                    <div className="intro">
                        <p className="eyebrow">Our Work</p>
                        <div className=" heading">
                            <h1>Recent projects we are proud of</h1>
                        </div>
                    </div>
                    <div className='RecentProjects-strip'>
                        <div className='RecentProjects-item'>
                            <div
                                className={`RecentProjects-swatch `}
                            >
                                <img alt='Service' />
                            </div>
                            <div className="RecentProjects-text">
                                <h3 className="RecentProjects-name">Gold-Line Feature Wall</h3>
                                {/* <p className="services-desc">Hello</p> */}
                                <a className="RecentProjects-link" href="#contact">
                                    Explore service
                                </a>
                            </div>
                        </div>
                         <div className='RecentProjects-item'>
                            <div
                                className={`RecentProjects-swatch `}
                            >
                                <img alt='Service'/>
                            </div>
                            <div className="RecentProjects-text">
                                <h3 className="RecentProjects-name">Gold-Line Feature Wall</h3>
                                {/* <p className="services-desc">Hello</p> */}
                                <a className="RecentProjects-link" href="#contact">
                                    Explore service
                                </a>
                            </div>
                        </div>
                         <div className='RecentProjects-item'>
                            <div
                                className={`RecentProjects-swatch `}
                            >
                                <img alt='Service'/>
                            </div>
                            <div className="RecentProjects-text">
                                <h3 className="RecentProjects-name">Gold-Line Feature Wall</h3>
                                {/* <p className="services-desc">Hello</p> */}
                                <a className="RecentProjects-link" href="#contact">
                                    Explore service
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className='btnSec'>
                        <div className="primaryBtn2">
                            Explore All Projects <IoArrowForward />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default RecentProjects
