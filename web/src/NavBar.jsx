import React,{useEffect,useState} from "react";
import { Link } from "react-router";
import './header.css'
import b1 from "./icon/11.jpg";
import b2 from "./icon/22.jpg";
import b3 from "./icon/33.jpg";
import c1 from "./icon/c1.jpg";
import c2 from "./icon/c2.jpg";
import c3 from "./icon/c3.jpg";
import c4 from "./icon/c4.jpg";
import c5 from "./icon/c5.jpg";
import c6 from "./icon/c6.jpg";
// import G11 from "./icon/G11.jpg";
// import G22 from "./icon/G22.jpg";
// import G33 from "./icon/G33.jpg";
// import G44 from "./icon/G44.jpg";
import image from "./icon/BC1.png";
import { FaClock, FaEnvelope, FaFlag, FaMapMarkerAlt, FaPhoneAlt, FaTimes, FaUserFriends } from 'react-icons/fa';
import { IoIosMail } from "react-icons/io";
import { FaFacebookF, FaXTwitter, FaInstagram, FaMagnifyingGlass, FaLocationDot } from 'react-icons/fa6';

// const babysitters = [
//   {
//     name: 'Jane Matthews',
//     image: G11,
//     description: 'Glavi amet ritnisi libero molestie ante ut fringilla purus eros quis glavrid from dolor amet iquam lorem bibendum',
//   },
//   {
//     name: 'Mary Smith',
//     image: G22,
//     description: 'Glavi amet ritnisi libero molestie ante ut fringilla purus eros quis glavrid from dolor amet iquam lorem bibendum',
//   },
//   {
//     name: 'Mila Smith',
//     image: G33,
//     description: 'Glavi amet ritnisi libero molestie ante ut fringilla purus eros quis glavrid from dolor amet iquam lorem bibendum',
//   },
//   {
//     name: 'Gladys Burton',
//     image: G44,
//     description: 'Glavi amet ritnisi libero molestie ante ut fringilla purus eros quis glavrid from dolor amet iquam lorem bibendum',
//   },
// ];
export default function NavBar(){
  const[babysitters,setBabysitters]=useState([]);
  useEffect(() => {
    fetch('http://localhost:5000/api/babysitters')
    .then((res)=>res.json())
    .then((data)=>setBabysitters(data))
    .catch((err)=>console.error(err));
  },[]);
    return (<>
        <div className="header">
            <div className="logo-container">
            <Link><h1><span>B</span>ABY<span>C</span>ARE</h1></Link>
           </div>
          <div className="nav-links">
            <ul>
              <Link className="link" to="/"><h2>Home</h2></Link><br /> 
             <Link className="link" to="/about"><h2>About</h2></Link><br />
             <Link className="link" to="/page"><h2>Page</h2></Link><br />
             <Link className="link" to="/contact"><h2>Contact</h2></Link><br /> 
             </ul>
           </div>
           <div className="quote-button">
               <Link><button>GET A QUOTE</button></Link>
           </div>
        </div>


        <div className="header1"> 
            <div className="head1">
              <FaPhoneAlt /><span>+1 1 800 123 4567</span>
              <IoIosMail/><span>babycare@support.com</span>
              <FaLocationDot /><span>7507 Dewey Route,East Darrywile</span>
            </div>
            <div className="head2">
               <FaMagnifyingGlass />
               <FaFacebookF />
               <FaXTwitter />
               <FaInstagram />
            </div>
        </div>


        <div className="background-img">
             <div className="overlay"></div>
            <h1>About us</h1>
            <h4>we help busy families</h4> 
        </div>
         <div className="image-row">
          <div className="image-col">
               <img src={b1} alt="baby" />  
               <img src={b2} alt="baby" /> 
               <img src={b3} alt="baby" />
               </div>
        </div>


        <div className="services">
           <div> <h1>Our Services</h1></div>

            <div className="ser">
            <div className="card">
               <img src={c1} alt="service" /> 
               <h2>Service 1</h2>
               <p>lorem inpsum dolor sit amet, consectetur adipiscing elit.</p>

            </div>
            <div className="card">
               <img src={c2} alt="service" /> 
               <h2>Service 2</h2>
               <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

            </div>
            <div className="card">
               <img src={c3} alt="service" />
               <h2>Service 3</h2>
               <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

            </div>
            <div className="card">
               <img src={c4} alt="service" />
               <h2>Service 4</h2>
               <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

            </div>
            <div className="card">
              <img src={c5} alt="service" />
               <h2>Service 5</h2>
               <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

            </div>
             <div className="card">               
               <img src={c6} alt="service" />
               <h2>Service 6</h2>
               <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.<br /> sed do eiusmod tempor incididunt</p>
            </div>
            </div>
        </div>


        
           <div className="info">
             <div className="info-item">
               <h2>01</h2>
               <p>Baby Care Solutions</p>
            </div>
            <div className="info-item">
              <h2>02</h2>
              <p>Child Care<br />Professionals</p>
            </div>
            <div className="info-item">
              <h2>03</h2>
              <p>We give children a big<br />boost on learning</p>
            </div>
            <div className="info-item">
              <h2>04</h2>
              <p>For children 5 months<br />to 6 years of age</p>
            </div>
         </div>

         <div>
            <section className="babysitters-section">
              <h2 className="title">Meet Your Babysitter</h2>
              <div className="babysitter-grid">
                {babysitters.map((sitter, index) => (
                  <div className="babysitter-card" key={index}>
                    <div>
                      <img src={sitter.image} alt={sitter.name} />
                    </div>
                    <div>
                        <h3>{sitter.name}</h3>
                        <p>{sitter.description}</p>
                         <div className="social-icons">
                      <FaFacebookF />
                      <FaXTwitter />
                      <FaInstagram />
                    </div>
                    </div>
                    
                  </div>
                ))}
                </div>
                  <p className="footer-note">Images from Freepik</p>
                  <div className="quote-button">
                           <Link><button>MORE BABYSITTERS NEAR ME</button></Link>
                   </div>
            </section>
         </div>


          <div className="hero-section">
      <div className="hero-text">
        <h1>Welcome to <br />Babysitting Agency</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
          nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <ul>
          <li>✔ Social and Emotional Development for Children</li>
          <li>✔ Enhancing Communication Skills</li>
          <li>✔ Learning New Skills and Interests</li>
        </ul>
        <button className="learn-more">LEARN MORE</button>
      </div>
      <div className="hero-image">
        <img src={image} alt="Babysitting" />
      </div>
    </div>


     <div className="features-section">
      <div className="features-left">
        <h1>Every Baby with<br />Love & Safety</h1>
        <p>
          Sample text. Click to select the Text Element. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <button className="learn-more">Learn More</button>
      </div>

      <div className="features-right">
        <div className="feature-item">
          <FaMapMarkerAlt className="ico" />
          <div>
            <h2>15</h2>
            <p>Location Service</p>
          </div>
        </div>

        <div className="feature-item">
          <FaClock className="ico" />
          <div>
            <h2>24/7</h2>
            <p>Customer care</p>
          </div>
        </div>

        <div className="feature-item">
          <FaFlag className="ico" />
          <div>
            <h2>8</h2>
            <p>Years Experience</p>
          </div>
        </div>

        <div className="feature-item">
          <FaUserFriends className="ico" />
          <div>
            <h2>1.8 M+</h2>
            <p>Happy Clients</p>
          </div>
        </div>
      </div>
    </div>


     <div className="container" id="contact">
      {/* Left Side */}
      <div className="left">
        <h2>We give children a big boost on learning, for life!</h2>
        <p className="desc">Sample text. Click to select the Text Element.</p>
        <div className="phone-box">
          <FaPhoneAlt className="phone-icon" />
          <span className="phone-number">+1 (234) 567-8910</span>
        </div>
        <p className="image-credit">Images from <a href="#">Freepik</a></p>
      </div>

      {/* Right Side */}
      <div className="right">
        <h1>Need a Babysitter?</h1>
        <form className="form">
          <label>Name</label>
          <input type="text" placeholder="Enter your Name" />

          <label>Phone</label>
          <input type="text" placeholder="Enter your phone (e.g. +14155552675)" />

          <label>Message</label>
          <textarea placeholder="Enter your message" rows="4"></textarea>

          <button type="submit">REQUEST FOR CALL</button>
        </form>
      </div>
    </div>


    <footer className="footer">
      <div className="footer-top">
        <div className="footer-section about">
          <h2 className="logo">BABYCARE</h2>
          <p>We offer child care services for families in need of a short-term babysitter, a nanny, or a childminder. Images from Freepik</p>
          <div className="address">
            <FaMapMarkerAlt className="icon" />
            <span>7507 Dewey Route, East Darryville, ME 36932, United States</span>
          </div>
          <a href="#" className="map-link">show on map</a>
          <div className="social-icons">
            <FaFacebookF />
            <FaTimes />
            <FaInstagram />
          </div>
        </div>

        <div className="footer-section contact">
          <h3>Need a Babysitter?</h3>
          <div className="phone">
            <FaPhoneAlt className="icon" />
            <span>+1-800-123-4567</span>
          </div>
          <p>Mon-Fri: 9 AM - 6 PM</p>
          <p>Saturday: 9 AM - 4 PM</p>
          <p><strong>Emergency Available!</strong></p>
          <div className="email">
            <FaEnvelope className="icon" />
            <span>babycare@support.com</span>
          </div>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">About Company</a></li>
            <li><a href="#">Our Services</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Our Team</a></li>
            <li><a href="#">Testimonials</a></li>
            <li><a href="#">Our Vision</a></li>
          </ul>
        </div>
      </div>
         <div className="HR"><hr/></div>
      <div className="newsletter">
        <h3>Newsletter</h3>
        <div className="newsletter-form">
          <input type="text" placeholder="Enter your Name" />
          <button>SUBMIT</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>BabyCare © 2025 All rights reserved. <a href="#">Terms of use</a> and <a href="#">Privacy Policy</a></p>
      </div>
    </footer>
     </>
    )

}