import React from "react";
function Contact() {
  return (
    <div  style={{backgroundColor:"#f0f0f0",padding:"20px",borderRadius:"8px",marginTop:"20px"}}>
      <h2 style={{color:"#000080"}}>--Get in Touch--</h2>
      <h2 style={{color:"black"}}>Ready to Grow Your Business?</h2>
      <p>Contact us today to get started!</p>
      <form>
        <input type="text" id="name" placeholder="Your Name" required style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ccc" }} /><br />
        <input type="email" id="email" placeholder="Your Email" required style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ccc" }} /><br />
        <textarea id="message" placeholder="Your Message" required style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ccc", width: "70px", height: "70px" }}></textarea><br />
        <button type="submit" style={{ backgroundColor: "#000080", color: "#fff", padding: "10px 20px", borderRadius: "4px", cursor: "pointer", fontWeight: "600" }}>Send Message</button>
      </form>
    </div>
  );
}

export default Contact;

