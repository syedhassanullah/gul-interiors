import React from 'react';
import { FiHome, FiCalendar, FiTool, FiShield } from 'react-icons/fi';
import './TrustStrip.css';

export default function TrustStrip() {
  const features = [
    {
      icon: <FiHome />,
      text: 'Residential, commercial & industrial'
    },
    {
      icon: <FiCalendar />,
      text: 'Free site visit & quote'
    },
    {
      icon: <FiTool />,
      text: 'Skilled in-house team'
    },
    {
      icon: <FiShield />,
      text: 'On-time, tidy execution'
    }
  ];

  return (
    <div className="trust-strip">
      <div className="container">
        <div className="trust-strip-wrapper">
          {features.map((item, index) => (
            <div className="trust-item" key={index}>
              <div className="trust-icon">
                {item.icon}
              </div>

              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
