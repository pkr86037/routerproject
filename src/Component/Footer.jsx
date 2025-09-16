import "../App.css"

export const Footer = () => {
    return(
        <>
       <footer>
  <div class="footer-container">
    <div class="footer-about">
      <h2>About Us</h2>
      <p>We are dedicated to providing quality services and support. 
      Your satisfaction is our priority.</p>
    </div>

    <div class="footer-links">
      <h2>Quick Links</h2>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">About</a></li>
      </ul>
    </div>

    <div class="footer-contact">
      <h2>Contact</h2>
      <p>Email: info@example.com</p>
      <p>Phone: +91 98765 43210</p>
      <p>Address: New Delhi, India</p>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2025 Your Website | All Rights Reserved</p>
  </div>
</footer>

        </>
    )
}