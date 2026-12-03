import { useState, useEffect } from "react"
import { NavLink } from "react-router-dom";
// import { Link } from "react-scroll";
import './Nav.css'
import SideNav from "./SideNav";
import { Slant as Hamburger } from 'hamburger-react'
// import logo from '../../assets/images/GULLOGO WHOTE.png'
// import logo from '../../assets/images/Gul Interiors New logo2 (1).png'
import logo from '../../assets/images/gul-logo-new-512.png'
// import { IoCallOutline } from "react-icons/io5";





const Nav = () => {
    const [navClass, setNavClass] = useState('navigation inactive-Nav');

    useEffect(() => {
        const changeBackNav = () => {
            if (window.scrollY > 80) {
                setNavClass('navigation active-Nav');
            } else {
                setNavClass('navigation inactive-Nav');
            }
        };

        window.addEventListener('scroll', changeBackNav);
        return () => window.removeEventListener('scroll', changeBackNav);
    }, []);

    // Toggle Work

    const [sideBar, setSideBar] = useState(false)

    const open = () => {
        setSideBar(true)
    }

    const close = () => {
        setSideBar(false)
    }

    const HandelTogel = (toggled) => {
        if (toggled) {
            open();
        } else {
            close();
        }
    }
    // const scrollToSection = (id) => {
    //     const section = document.getElementById(id);
    //     if (section) {
    //         section.scrollIntoView({ behavior: "smooth" });
    //         window.location.hash = id; // 👈 URL me #id add ho jayega
    //     }
    // };
    // const scrollToSection = (id) => {
    //     const section = document.getElementById(id);
    //     if (section) {
    //         section.scrollIntoView({ behavior: "smooth" });

    //         // 👇 URL me #id add kar do
    //         window.location.hash = id;
    //     }

    // };
    // const [servicesOpen, setServicesOpen] = useState(false);



    return (
        <>
            <nav className={navClass}>
                <div className="upper-nav">

                </div>
                <div className="nav-container container">
                    <div className="nav-title">

                        <div className="title-img"><img src={logo} alt="logo" /></div>
                        <div className="title-text">Gul Interiors</div>
                    </div>
                    <div className="nav-item">
                        <ul>
                            <li className="Nav-Link">
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li className="Nav-Link">
                                {/* <Link onClick={() => scrollToSection("about")} smooth={true} duration={500} offset={-50} >About Us</Link> */}
                                <NavLink to="/about" >About Us</NavLink>
                                {/* <button >About</button> */}

                            </li>

                            <li className="Nav-Link">
                                <NavLink to="/services">Services</NavLink>
                            </li>




                            {/* <li className="Nav-Link">
                                <Link>Services</Link>
                            </li> */}
                            {/* <li className="Nav-Link dropdown"> */}

                                {/* <Link className="dropdown-title">Services </Link>

                                <div className="services-dropdown">
                                    <div className="dropdown-column">
                                        <h4>Design</h4>
                                        <button >UI/UX Design</button>
                                        <button >Web Design</button>
                                        <button >Brand Identity</button>
                                    </div>

                                    <div className="dropdown-column">
                                        <h4>Development</h4>
                                        <button >Web Development</button>
                                        <button >React Development</button>
                                        <button >API Integration</button>
                                    </div>

                                    <div className="dropdown-column">
                                        <h4>Marketing</h4>
                                        <button >SEO</button>
                                        <button >Social Media</button>
                                        <button >Paid Ads</button>
                                    </div>
                                </div> */}
                            {/* </li> */}





                            <li className="Nav-Link">
                                <NavLink to="/product">Projects</NavLink>
                            </li>
                            <li className="Nav-Link">
                                <NavLink to={'/contact'}>Contact</NavLink>
                            </li>
                        </ul>









                    </div>

                    <div className="nav-contact">
                        {/* <div className="icon contact-icon">
                            <IoCallOutline />
                        </div>
                        <div className="contact-num">
                            0318-1088606
                            <br />
                            0309-0660970
                        </div> */}
                        <div className="nav-button">
                            Free Quote
                        </div>

                    </div>
                    <div className="humburger">
                        <Hamburger
                            toggled={sideBar}
                            toggle={setSideBar}
                            onToggle={HandelTogel}
                            type='primary'
                            size={22} />
                    </div>
                    <SideNav sideBarButton={sideBar} />
                </div>
            </nav>
        </>
    )
}

export default Nav;