import React from 'react'

export default function Footer() {
  return (
<footer className="custom-footer mt-5">
  <div className="container py-5">
    <div className="row">
      <div className="col-md-4 mb-4">
        <img src="assets/Images/withoutbg.png" alt="Logo" style={{ width: '120px' }} />
        <p className="text-white mt-3">
          Discover top businesses in your area. Quick and reliable listings at your fingertips.
        </p>
      </div>
      <div className="col-md-4 mb-4">
        <h5 className="text-white mb-3">Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="#" className="footer-link">Home</a></li>
          <li><a href="#" className="footer-link">About Us</a></li>
          <li><a href="#" className="footer-link">Services</a></li>
          <li><a href="#" className="footer-link">Contact</a></li>
        </ul>
      </div>
      <div className="col-md-4 mb-4">
        <h5 className="text-white mb-3">Contact Us</h5>
        <p className="text-white mb-1">📍 123 Business Street, City Name</p>
        <p className="text-white mb-1">📞 +1 234 567 890</p>
        <p className="text-white mb-3">✉️ info@businesslist.com</p>
        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
    </div>
  </div>
  <div className="footer-bottom py-3 text-center text-white">
    © {new Date().getFullYear()} GUJARAT ESSENTIAL GOODS. All rights reserved.
  </div>
</footer>    )
}
