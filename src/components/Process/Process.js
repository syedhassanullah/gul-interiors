import React from 'react'
import './Process.css'
// import { number } from 'framer-motion';

// const SERVICES = [
//   {
//     number: "01",
//     title: "Free consultation",
//     description: "Tell us about your space. We arrange a site visit and take accurate measurements.",
//   },



// ];
function Process() {
  return (
    <>
      <div id='process' className='process '>
        <div className='process2 section-padding'>
          <div className='container'>
            <div className="intro">
              <p className="eyebrow">How It Works</p>
              <div className="heading">
                <h1>From first call to final handover</h1>
              </div>
            </div>
            {/* <p className="lede">
                Every job we take on at the display center falls into one of these.
                Walk in and see the materials before you decide.
              </p> */}
            <div className='flow-strip'>
              <div className='flow-item'>
                <div className='count-num'>01</div>
                <h4>Free consultation</h4>
                <p>Tell us about your space. We arrange a site visit and take accurate measurements.</p>
              </div>
              <div className='flow-item'>
                <div className='count-num'>02</div>
                <h4>Design & quote</h4>
                <p>We recommend materials and finishes and share a clear, itemised quote.</p>
              </div>
              <div className='flow-item'>
                <div className='count-num'>03</div>
                <h4>Skilled execution</h4>
                <p>Our team installs with precision, keeping your site tidy and on schedule.</p>
              </div>
              <div className='flow-item'>
                <div className='count-num'>04</div>
                <h4>Handover & care</h4>
                <p>A final walk-through to make sure every detail meets your expectations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Process
