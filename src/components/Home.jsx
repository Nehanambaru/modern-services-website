import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="whole">
      <div className="left">
          <h1 style={{color:"black"}}>Grow Your Business </h1><h1 style={{color:"#000080",marginTop:"10px"}}>with Our Solutions</h1>
          <p>We help you achieve your goals and boost your online presence.</p>
          <button onClick={()=>alert("Getting started...")} style={{ backgroundColor: "#000080", color: "#fff", border: "none", padding: "8px 16px", marginRight: "10px", borderRadius: "4px", cursor: "pointer", fontWeight: "600" }}>Get Started</button>
          <button onClick={()=>alert("Learn more...")} style={{ backgroundColor: "#000080", color: "#fff",  padding: "8px 16px", borderRadius: "4px", cursor: "pointer", fontWeight: "600" }}>Learn More</button>
      </div>
      <div className="right">
        <img src="https://images.media.io/color/banner-pic.jpg" alt="Work from Home" width="400" />
      </div>
      
    </div>
    
    
  );
}

export default Home;

      
    
