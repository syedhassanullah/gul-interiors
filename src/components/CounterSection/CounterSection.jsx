import React from 'react'
import './CounterSection.css'

function CounterSection() {
    return (
        <>
            <div className='CounterSection section-padding'>
                <div className='container'>
                    <div className='Counter-Strip'>
                        <div className='counter-Item'>
                            <h2>10+</h2>
                            <p>Years of experience</p>
                        </div>
                        <div className='counter-Item'>
                             <h2>500+</h2>
                            <p>Spaces finished</p>
                        </div>
                        <div className='counter-Item'>
                             <h2>7</h2>
                            <p>Specialist services</p>
                        </div>
                        <div className='counter-Item'>
                             <h2>100%</h2>
                            <p>Free site visit</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CounterSection;
