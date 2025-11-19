import React from 'react';


export default function ContactUsPage() {
  return (
    <div className="contact-page">
      <div className="contact-header text-center py-5">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Please reach out with any questions or feedback.</p>
      </div>

      <div className="container py-5">
        <div className="row g-5">
          <div className="col-md-6">
            <h4>Get In Touch</h4>
            <p><strong>Address:</strong> 123 Business Street, Your City</p>
            <p><strong>Phone:</strong> +1 234 567 890</p>
            <p><strong>Email:</strong> info@businesslist.com</p>
            <div className="map-placeholder mt-4">
              {/* You can embed Google Maps iframe here if needed */}
              <div className="map-box">Map Placeholder</div>
            </div>
          </div>

          <div className="col-md-6">
            <h4>Send Us a Message</h4>
            <form className="contact-form">
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Your Name" required />
              </div>
              <div className="mb-3">
                <input type="email" className="form-control" placeholder="Your Email" required />
              </div>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Subject" />
              </div>
              <div className="mb-3">
                <textarea className="form-control" rows="5" placeholder="Your Message" required></textarea>
              </div>
              <button type="submit" className="btn submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
