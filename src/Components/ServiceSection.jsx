
import React from "react";
//  import "./service.css";




// import handshakeImg from "../assets/images/handshake-man-woman-after-signing-business-contract-closeup.jpg";

import handshakeImg from "../Components/assets/images/handshake-man-woman-after-signing-business-contract-closeup.jpg";

function ServicesSection() {
  return (
    <section className="services-fp section-padding" id="services-fp">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-title-wrap d-flex justify-content-center align-items-center mb-5">
              <img src={handshakeImg} className="avatar-image img-fluid" alt="" />
              <h2 className="">Services</h2>
            </div>
          </div>
        </div>

        <div className="row pt-lg-5">
          {/* Top Row - 3 Services */}
          <div className="col-lg-4 col-12">
            <div className="services-thumb-fp">
              <div className="d-flex flex-wrap align-items-center border-bottom mb-4 pb-3">
                <h3 className="mb-0">Websites</h3>
                <div className="services-price-wrap ms-auto">
                  <p className="services-price-text mb-0">$2,400</p>
                  <div className="services-price-overlay"></div>
                </div>
              </div>
              <p>Custom website development with modern technologies and responsive design.</p>
              <a href="#contact" className="custom-btn custom-border-btn btn mt-3">Discover More</a>
              <div className="services-icon-wrap d-flex justify-content-center align-items-center">
                <i className="services-icon fa fa-globe"></i>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-12">
            <div className="services-thumb-fp">
              <div className="d-flex flex-wrap align-items-center border-bottom mb-4 pb-3">
                <h3 className="mb-0">Branding</h3>
                <div className="services-price-wrap ms-auto">
                  <p className="services-price-text mb-0">$1,200</p>
                  <div className="services-price-overlay"></div>
                </div>
              </div>
              <p>Professional branding solutions to establish your company's unique identity.</p>
              <a href="#contact" className="custom-btn custom-border-btn btn mt-3">Discover More</a>
              <div className="services-icon-wrap d-flex justify-content-center align-items-center">
                <i className="services-icon fa fa-lightbulb"></i>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-12">
            <div className="services-thumb-fp">
              <div className="d-flex flex-wrap align-items-center border-bottom mb-4 pb-3">
                <h3 className="mb-0">E-commerce</h3>
                <div className="services-price-wrap ms-auto">
                  <p className="services-price-text mb-0">$3,600</p>
                  <div className="services-price-overlay"></div>
                </div>
              </div>
              <p>Complete e-commerce solutions with secure payment integration.</p>
              <a href="#contact" className="custom-btn custom-border-btn btn mt-3">Discover More</a>
              <div className="services-icon-wrap d-flex justify-content-center align-items-center">
                <i className="services-icon fa fa-shopping-cart"></i>
              </div>
            </div>
          </div>

          {/* Bottom Row - 3 Services */}
          <div className="col-lg-4 col-12">
            <div className="services-thumb-fp services-thumb-up">
              <div className="d-flex flex-wrap align-items-center border-bottom mb-4 pb-3">
                <h3 className="mb-0">SEO</h3>
                <div className="services-price-wrap ms-auto">
                  <p className="services-price-text mb-0">$1,450</p>
                  <div className="services-price-overlay"></div>
                </div>
              </div>
              <p>Search engine optimization to improve your website ranking.</p>
              <a href="#contact" className="custom-btn custom-border-btn btn mt-3">Discover More</a>
              <div className="services-icon-wrap d-flex justify-content-center align-items-center">
                <i className="services-icon fa fa-search"></i>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-12">
            <div className="services-thumb-fp services-thumb-up">
              <div className="d-flex flex-wrap align-items-center border-bottom mb-4 pb-3">
                <h3 className="mb-0">Mobile Apps</h3>
                <div className="services-price-wrap ms-auto">
                  <p className="services-price-text mb-0">$4,500</p>
                  <div className="services-price-overlay"></div>
                </div>
              </div>
              <p>Native and cross-platform mobile app development for iOS and Android.</p>
              <a href="#contact" className="custom-btn custom-border-btn btn mt-3">Discover More</a>
              <div className="services-icon-wrap d-flex justify-content-center align-items-center">
                <i className="services-icon fa fa-mobile"></i>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-12">
            <div className="services-thumb-fp services-thumb-up">
              <div className="d-flex flex-wrap align-items-center border-bottom mb-4 pb-3">
                <h3 className="mb-0">Cloud Solutions</h3>
                <div className="services-price-wrap ms-auto">
                  <p className="services-price-text mb-0">$2,800</p>
                  <div className="services-price-overlay"></div>
                </div>
              </div>
              <p>Cloud infrastructure setup, migration, and management services.</p>
              <a href="#contact" className="custom-btn custom-border-btn btn mt-3">Discover More</a>
              <div className="services-icon-wrap d-flex justify-content-center align-items-center">
                <i className="services-icon fa fa-cloud"></i>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
