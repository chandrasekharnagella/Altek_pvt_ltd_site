import React, { useState } from 'react';
import ContactPage from "./Contact";
import "./ServiceSection.css"
import ServicesSection from "./ServiceSection";
import JobAccordion from "./Carriers";
import heroImage from "./assets/images/banner-right-image.png";

function Home() {
    const [menuActive, setMenuActive] = useState(false);

    const toggleMenu = () => {
        setMenuActive(!menuActive);
    };

    const closeMenu = () => {
        setMenuActive(false);
    };

    return (
        <div className="home_container">

            <header className="header-area">
                <div className="container">
                    <div className="main-nav">
                        {/* <!-- ***** Logo Start ***** --> */}
                        <a href="#top" className="logo">
                            <img src="/logo.png" alt="Altek Logo" />
                        </a>


                        {/* <!-- ***** Logo End ***** -->
                <!-- ***** Menu Start ***** --> */}
                        <ul className={`nav ${menuActive ? 'active' : ''}`} style={{ display: menuActive ? 'block' : '' }}>
                            <li className="scroll-to-section"><a href="#top" className="active" onClick={closeMenu}>Home</a></li>
                            <li className="scroll-to-section"><a href="#portfolio" onClick={closeMenu}>About</a></li>
                            <li className="scroll-to-section"><a href="#services-fp" onClick={closeMenu}>Services</a></li>
                            <li className="scroll-to-section"><a href="#careers" onClick={closeMenu}>Careers</a></li>
                            <li className="scroll-to-section"><a href="#contact" onClick={closeMenu}>Contact</a></li>
                               {/* <li className="scroll-to-section"><a href="#contact" onClick={closeMenu}>Contact</a></li> */}
                        </ul>
                        <a className={`menu-trigger ${menuActive ? 'active' : ''}`} onClick={toggleMenu}>
                            <span>Menu</span>
                        </a>
                        {/* <!-- ***** Menu End ***** --> */}
                    </div>
                </div>
            </header>

            {/* <!-- ***** Hero Section 1 Start ***** --> */}
            <div className="main-banner herosec1" id="top">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 align-self-center">
                            <div className="left-content header-text">
                                <h6>Welcome to <span>ALTEK</span> </h6>
                                <h2>We Make <span style={{ color: '#686d70' }}>Digital Ideas</span> &amp; <span style={{ color: '#fe3f40' }}>Software</span> Solutions</h2>
                                <p><span>ALTEK</span> is a professional software development company providing cutting-edge
                                    solutions for your business needs.</p>
                                {/* <form id="search" action="#" method="GET" style={{
                                    marginTop: '30px',
                                    position: 'relative',
                                    width: '100%',
                                    maxWidth: '450px',
                                    backgroundColor: '#03a4ed',
                                    borderRadius: '30px',
                                    padding: '5px'
                                }}>
                                    <input
                                        type="text"
                                        placeholder="Your website URL..."
                                        style={{
                                            width: 'calc(100% - 150px)',
                                            height: '50px',
                                            padding: '0 20px',
                                            borderRadius: '25px',
                                            border: 'none',
                                            backgroundColor: 'transparent',
                                            color: '#fff',
                                            outline: 'none',
                                            fontSize: '15px'
                                        }}
                                        className="hero-input"
                                    />
                                    <button
                                        type="submit"
                                        style={{
                                            position: 'absolute',
                                            right: '5px',
                                            top: '5px',
                                            backgroundColor: '#fff',
                                            color: '#03a4ed',
                                            padding: '0 25px',
                                            borderRadius: '25px',
                                            border: 'none',
                                            height: '50px',
                                            fontWeight: '700',
                                            fontSize: '14px',
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        Analyze Site
                                    </button>
                                </form> */}
                            </div>
                        </div>
                        <div className="col-lg-6 align-self-center">
                            <div className="right-image">
                                <img src={heroImage} alt="Software Solutions" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            {/* 
        <!-- *****Hero Section 1  END  ***** -->

    <!-- ***** About US start ***** --> */}

            {/* <div id="portfolio" className="our-portfolio section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                               
                                <h2>See What Our Agency <em>Offers</em> & What We <span>Provide</span></h2>


                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-3 col-sm-6">
                            <a href="#">
                                <div className="item featured">
                                    <div className="icon">
                                       
                                        <i className="fa fa-search" style={{ fontSize: '30px', color: '#fff' }}></i>
                                    </div>
                                    <div class="showed-content">
                              

                                Software Development
                            </div>
                                    <div className="hidden-content">
                                        <p>Providing global IT services, End-To-End software delivery, Custom application development & IT Modernization.</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <a href="#">
                                <div className="item">
                                    <div className="icon">
                                        <i className="fa fa-code" style={{ fontSize: '30px', color: '#03a4ed' }}></i>
                                    </div>
                                    <div className="showed-content">
                                       Web Development
                                    </div>
                                    <div className="hidden-content">
                                        <p>Delivering enterprise web and digital solutions across platforms, portals, Web and Mobile applications & Digital products.</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <a href="#">
                                <div className="item">
                                    <div className="icon">
                                        <i className="fa fa-mobile" style={{ fontSize: '30px', color: '#03a4ed' }}></i>
                                    </div>
                                    <div className="showed-content">
                                           IT Staffing
                                    </div>
                                    <div className="hidden-content">
                                        <p>A Global IT staffing company connecting organizations with highly skilled and specialized technology professionals.</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <a href="#">
                                <div className="item">
                                    <div className="icon">
                                        <i className="fa fa-cloud" style={{ fontSize: '30px', color: '#03a4ed' }}></i>
                                    </div>
                                    <div className="showed-content">
                                        Consulting Services 
                                    </div>
                                    <div className="hidden-content">
                                        <p>Business and management consulting, IT and technology advisory, Digital transformation and innovation,Digital transformation and innovation.</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div> */}

            {/* About US Start */}

        <div id="portfolio" class="our-portfolio section">
        <div class="container">
            <div class="row">
                <div class="col-lg-6 offset-lg-3">
                    <div class="section-heading">
                        {/* <h1 class="section-heading-aboutus">About Us </h1> */}
                        <h2>See What Our Agency <em>Offers</em> & What We <span>Provide</span></h2>

                       
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-3 col-sm-6">
                   
                    <a href="#">
                        <div class="item">

                            <div class="hidden-content">
                                {/* <h4>SEO Analysis</h4> */}
                                <p>Providing global IT services, End-To-End software delivery, Custom application development & IT Modernization</p>
                            </div>
                            <div class="showed-content">
                                {/* <img src="assets/images/portfolio-image.png" alt=""/> */}

                                Software Development
                            </div>
                        </div>
                    </a>
                </div>
                <div class="col-lg-3 col-sm-6">
                    <a href="#">
                        <div class="item">
                            <div class="hidden-content">
                                
                                <p>A Global IT staffing company connecting organizations with highly skilled and specialized technology professionals.</p>
                            </div>
                            <div class="showed-content">
                             
                                IT Staffing

                            </div>
                        </div>
                    </a>
                </div>
                <div class="col-lg-3 col-sm-6">
                    <a href="#">
                        <div class="item">
                            <div class="hidden-content">
                               
                                <p>Delivering enterprise web and digital solutions across platforms, portals, Web and Mobile applications & Digital products.</p>
                            </div>
                            <div class="showed-content">
                             
                               Web Development 
                            </div>
                        </div>
                    </a>
                </div>
                <div class="col-lg-3 col-sm-6">
                    <a href="#">
                        <div class="item">
                            <div class="hidden-content">
                              
                                <p>Business and management consulting, IT and technology advisory, Digital transformation and innovation.</p>
                            </div>
                            <div class="showed-content">
                                

                                Consulting Services 
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    </div>






            

            <ServicesSection />
            <div id="careers">
                <JobAccordion />
            </div>

            <div id="contact">
                <ContactPage />
            </div>


        </div>
    );
}

export default Home;