import "./ServicesSection.css";
// import imgservice from '../../../assets/images/about7.webp';
import { IoArrowForward } from "react-icons/io5";
import img1 from '../../../assets/images/SERVICES/images1.jpeg'
import img2 from '../../../assets/images/SERVICES/Luxury-wood-wall-paneling-1024x683.webp'
import img3 from '../../../assets/images/SERVICES/369638701140861311456.jpeg'
// import img4 from '../../../assets/images/SERVICES/image.jpeg'
import img5 from '../../../assets/images/SERVICES/images (2).jpeg'
import img6 from '../../../assets/images/SERVICES/STRIEF-1-of-1-scaled-1.webp'
import img7 from '../../../assets/images/SERVICES/Blackout_zebra-livingroom.webp'



const SERVICES = [
  {
    name: "False Ceiling",
    swatch: "ceiling",
    description:
      "POP and gypsum ceilings with built-in lighting, shaped to fit the room.",
      image:img3
  },
   {
    name: "Wall Panels",
    swatch: "panels",
    description:
      "PVC, wooden and WPC panels that add texture and warmth without the upkeep.",
      image:img2
  },
  {
    name: "Flooring",
    swatch: "Flooring",
    description:
      "Floors that look refined and wear well, installed and finished with care.",
      image:img5
  },
   {
    name: "Blinds & Curtains",
    swatch: "panels",
    description:
      "Roller, zebra and blackout blinds tailored to the size of every window.",
      image:img7
  },
  {
    name: "Wallpaper",
    swatch: "wallpaper",
    description:
      "3D, textured and imported wallpaper for living rooms, bedrooms and feature walls.",
    image:img1
  },
 
  
  {
    name: "Doors & Windows",
    swatch: "custom",
    description:
      "Custom doors and window finishes crafted to match the rest of your interior.",
      image:img6
  },
  
 
  //  {
  //   name: "Custom Interiors",
  //   swatch: "custom",
  //   description:
  //     "Full-room planning that brings wallpaper, panels and ceiling together as one look.",
  //     image:img4
  // },
  
];

export default function ServicesSection() {
  return (
    <section className=" services-section section-padding">
      <div className="container">
        <div className="intro">
          <p className="eyebrow">What we install</p>
          <div className=" heading">
            <h1>Four ways to finish a room</h1>
          </div>
          <p className="lede">
            Every job we take on at the display center falls into one of these.
            Walk in and see the materials before you decide.
          </p>
        </div>

        <div className="services-strip">
          {SERVICES.map((service) => (
            <article className="services-item" key={service.name}>
              <div
                className={`services-swatch `}
              >
                <img alt="Service" src={service.image1} />
              </div>
              <div className="services-text">
                <h3 className="services-name">{service.name}</h3>
                <p className="services-desc">{service.description}</p>
                <a className="services-link" href="#contact">
                  Explore service <IoArrowForward />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="btnSec">
        <div className="secondaryBtn2">
          View All Services <IoArrowForward />
        </div>
        </div>
      </div>
    </section>
  );
}
