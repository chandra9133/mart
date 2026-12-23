
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

import "../styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert("Contact form submission will be implemented later.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="contact-label">GET IN TOUCH</span>
        <h1>Contact Us</h1>
        <p>
          Have a question or feedback? We'd like to hear from you.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-information">
          <span className="contact-label">CONTACT INFORMATION</span>
          <h2>Let's start a conversation.</h2>
          <p className="contact-info-description">
            Use the contact form to share your questions or feedback
            about the E-Mart project.
          </p>

          <div className="contact-info-item">
            <div className="contact-info-icon">
              <Mail size={21} />
            </div>
            <div>
              <h3>Email</h3>
              <p>support@emart.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">
              <Phone size={21} />
            </div>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">
              <MapPin size={21} />
            </div>
            <div>
              <h3>Location</h3>
              <p>Online Marketplace Project</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send us a message</h2>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-group">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="Enter the subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-button">
              Send Message
              <Send size={17} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
