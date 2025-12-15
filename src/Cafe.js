import React from "react";
import  { useState } from "react";
import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";
import menuItem1 from "./assests/menu-item-1.jpg";
import menuItem2 from "./assests/menu-item-2.jpg";
import menuItem3 from "./assests/menu-item-3.jpg";
import menuItem4 from "./assests/menu-item-4.jpg";
import menuItem5 from "./assests/menu-item-5.jpg";
import menuItem6 from "./assests/menu-item-6.jpg";
import bg4 from "./assests/antique-cafe-bg-04.jpg";
import client1 from "./assests/client1.jpeg";
import client2 from "./assests/client2.jpeg";
import client3 from "./assests/client3.jpeg";



const Cafe = () => {
  return (
    <div>
      <div className="first">
      <div className="container1" id="Home">
          <nav className="navbar">
            <ul>
              <li><a href="#Home">Home</a></li>
              <li><a href="#Menu">Menu</a></li>
              <li><a href="#About">About</a></li>
              <li><a href="#Contact">Contact</a></li>
            </ul>
          </nav>
        </div>
        <img src="https://img1.wsimg.com/isteam/stock/105065/:/" alt="Cafe" width="100%" height="800px" />
        
        <div className="box">
          <div className="box1">
            <h1>Antique Cafe</h1>
            <p style={{ color: "#bd7643", fontSize: "18px" }}>your daily energy booster.</p>
          </div>
          <div className="box2">
            <p style={{ color: "white" }}>
              This is a coffee shop template named Antique Cafe which is a parallax HTML5 template with a good responsiveness.
              Feel free to use this layout for your cafe. If you have any questions, please send us a message.
            </p>
          </div>
          <div className="box3">
            <p style={{ color: "#bd7643" }}>
              <i className="fa fa-coffee" style={{ fontSize: "20px", paddingRight: "5px", color: "#bd7643" }} />
              Let's Explore
            </p>
          </div>
        </div>
        <MenuSection />
        <AboutSection />
        <ContactSection />
        
      </div>
    </div>
  );
    
  };



const MenuSection = () => {
  const menuItems = [
    { name: "Hot Cappuccino", sizes: { S: "$8.50", L: "$10.50" }, img: menuItem1 },
    { name: "Hot Americano", sizes: { S: "$9.50", L: "$12.50" }, img: menuItem2 },
    { name: "Hot Latte", sizes: { M: "$11.75", L: "$14.75" }, img: menuItem3 },
    { name: "Iced Cappuccino", sizes: { S: "$8.50", L: "$10.50" }, img: menuItem4 },
    { name: "Iced Americano", sizes: { S: "$9.50", L: "$12.50" }, img: menuItem5 },
    { name: "Iced Milky Latte", sizes: { M: "$11.75", L: "$14.75" }, img: menuItem6 },
  ];

  return (
    <div className="second" id="Menu" style={{ position: "relative" }}>
      <img 
        src="https://png.pngtree.com/background/20240413/original/pngtree-sleek-coffee-shop-with-minimalist-design-featuring-white-walls-and-tile-picture-image_8478544.jpg" 
        width="100%" 
        height="800px" 
        alt="Menu Background" 
        style={{ objectFit: "cover" }} 
      />
      
      <h1 
        style={{ 
          textAlign: "center", 
          margin: "20px 0", 
          color: "black", 
          position: "absolute", 
          top: "10%", 
          left: "50%", 
          transform: "translateX(-50%)" 
        }}
      >
        Our Cafe Menu
      </h1>

      <div className="grid-container">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-item">
            <img src={item.img} alt={item.name} className="menu-img" />
            <div className="overlay">
              <h5>{item.name}</h5>
              {Object.entries(item.sizes).map(([size, price]) => (
                <p key={size}>{size} {price}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
const AboutSection = () => {
  return (
    <div className="third" id="About">
      <img src="https://thumbs.dreamstime.com/b/closeup-white-coffee-cup-beautiful-asian-woman-barista-background-serving-to-customer-job-occupation-food-drink-158991004.jpg" alt="About Us" width="100%" height="900px" />
      <div className="container" >
        <h1 style={{fontWeight:"bold",marginBottom:"5px"}}>About Our Cafe</h1>
       
       
       <p stye={{fontSize:"17px"}}>At Antique Cafe, we believe in the art of coffee and the joy of sharing it with others.
         Nestled in the heart of the city, our cafe is a cozy retreat where tradition meets modernity. 
        We source the finest beans from around the world, carefully roasted to perfection, to bring you a cup of coffee that’s rich in flavor and history.</p>
        < p stye={{fontSize:"17px"}}>Our passion goes beyond coffee.
           We create a warm and welcoming atmosphere where every guest feels at home.
            Whether you're here for a quick espresso or a leisurely latte, we strive to make every moment memorable.
             Our menu is crafted with love, offering a blend of classic favorites and innovative creations to suit every palate.
</p>
<p>Coffee is more than just a beverage; it’s an experience, a ritual, and a source of comfort. From the rich aroma of freshly ground beans to the first sip of a perfectly brewed cup, coffee has the power to awaken the senses and energize the soul. Sourced from the finest coffee plantations around the world, each cup tells a story of tradition, craftsmanship, and passion. Whether you enjoy it black, creamy, or infused with flavors, coffee is a universal language that brings people together, fueling conversations, creativity, and moments of pure joy.

</p>
<p stye={{fontSize:"17px"}}>Join us at Antique Cafe, where every sip tells a story.</p>
      </div>
  
      <button
  onClick={() => document.getElementById("Contact").scrollIntoView({ behavior: "smooth" })}
  style={{ fontSize: "25px", backgroundColor: "#317873", color: "white", padding: "10px", width: "160px", position:"absolute",border: "none",top:"50%",
    left:"43%", borderRadius: "8px" }}
>
  Contact
</button>

    </div>
  );
};


//import bg4 from "./path_to_your_image"; // Make sure to import your background image



//import bg4 from "./path-to-image/bg4.jpg"; // Replace with actual image path


const reviews = [
  {
    image: client1,
    text: "The service was excellent! Highly recommend them for anyone looking to improve their business!",
    name: "John Doe",
  },
  {
    image: client2,
    text: "Amazing experience! Very professional and attentive to every detail.",
    name: "Jane Smith",
  },
  {
    image: client3,
    text: "Best service ever! They exceeded our expectations and were very responsive.",
    name: "Emily Johnson",
  },
];

const ContactSection = () => {
  const [isFormVisible, setFormVisible] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  const toggleForm = () => {
    setFormVisible(!isFormVisible);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };
    console.log("Form Data: ", data);
  };

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div id="Contact" className="text-center mt-5" style={{ position: "relative" }}>
      <img 
        src={bg4} 
        width="100%" 
        height="800px" 
        alt="Contact Background" 
        style={{ objectFit: "cover" }} 
      />
      <div 
        style={{ 
          position: "absolute", 
          top: "36%", 
          left: "30%", 
          transform: "translate(-50%, -50%)", 
          color: "white", 
          backgroundColor: "rgba(0, 0, 0, 0.6)", 
          padding: "30px", 
          borderRadius: "10px" 
        }}
      >
        <h1>Contact Us</h1>
        <p>Have questions? Feel free to reach out to us!</p>
        <button 
          onClick={toggleForm}
          style={{ 
            fontSize: "18px", 
            padding: "7px 20px", 
            backgroundColor: "#317873", 
            color: "white", 
            border: "none", 
            borderRadius: "5px", 
            cursor: "pointer" 
          }}
        >
          Contact
        </button>
      </div>

      {isFormVisible && (
        <div 
          style={{ 
            position: "absolute", 
            top: "40%", 
            left: "30%", 
            transform: "translate(-50%, -50%)", 
            backgroundColor: "white", 
            padding: "34px", 
            borderRadius: "10px", 
            width: "400px", 
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.5)"
          }}
        >
          <button 
            onClick={toggleForm}
            style={{ 
              position: "absolute", 
              top: "8px", 
              left: "10px", 
              backgroundColor: "transparent", 
              color: "#317873", 
              border: "none", 
              fontSize: "20px", 
              cursor: "pointer" 
            }}
          >
            &#8592; Back
          </button>

          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Contact Form</h2>
          <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input type="text" name="name" placeholder="Enter your name" required style={{ padding: "10px", borderRadius: "5px" }} />
            <input type="email" name="email" placeholder="Enter your email" required style={{ padding: "10px", borderRadius: "5px" }} />
            <input type="text" name="phone" placeholder="Enter your phone number" required style={{ padding: "10px", borderRadius: "5px" }} />
            <textarea name="message" placeholder="Enter your message" required style={{ padding: "10px", borderRadius: "5px" }} />
            <button type="submit" style={{ padding: "10px", backgroundColor: "#317873", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>Send Message</button>
          </form>
        </div>
      )}

      {/* Client Review Section */}
      <div 
        style={{ 
          position: "absolute", 
          top: "40%", 
          left: "60%", 
          transform: "translateY(-50%)",
          backgroundColor: "white", 
          padding: "20px", 
          borderRadius: "10px", 
          width: "400px", 
          height:"420px",
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.5)"
        }}
      >
        <img 
          src={reviews[currentReview].image} 
          alt="Client" 
          style={{ width: "100%", borderRadius: "10px" }}
        />
        <h3>{reviews[currentReview].name}</h3>
        <p style={{ fontStyle: "italic", color: "#555" }}>
          {reviews[currentReview].text}
        </p>
        <button onClick={prevReview}>&#8592;</button>
        <button onClick={nextReview}>&#8594;</button>
      </div>
      <Footer/>
    </div>
  );
};
const Footer = () => {
  return (
    <div 
      style={{ 
        backgroundColor: "#222", 
        color: "white", 
        padding: "6px 0", 
        textAlign: "center", 
        position: "absolute", 
        bottom: "0", 
        width: "100%",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {/* Address Section */}
        <div>
          <h4>Our Address</h4>
          <p>123 Antique Street,Coffee Town,USA</p>
        </div>

        {/* Booking Section */}
        <div>
          <h4>Book a Table</h4>
          <p>Call us at: (123) 456-7890</p>
          <p>Email: reservations@antiquecafe.com</p>
        </div>

        {/* Opening Hours */}
        <div>
          <h4>Opening Hours</h4>
          <p>Monday - Friday: 7 AM - 9 PM</p>
          <p>Saturday - Sunday: 8 AM - 10 PM</p>
        </div>
      </div>
      <div style={{marginTop:"7px",textAlign:"center"}}>
      <a href="#Home" style={{ color: "white", textDecoration: "none",fontSize: "24px" }}>
          <i className="fa fa-home" aria-hidden="true"></i>
        </a>
      </div>

      {/* Copyright Section */}
      <div style={{ marginTop: "15px", borderTop: "1px solid white", paddingTop: "7px" }}>
        <p>&copy; {new Date().getFullYear()} Antique Cafe. All Rights Reserved.</p>
      </div>
    </div>
  );
};



export default Cafe;
