"use client"

import { useState } from "react"
import './Style/contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Contact form submitted:", formData)
    // Handle form submission here
    alert("Message sent successfully!")
    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
  }

  return (
    <div className="contact-page">
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-top-content">
              <div className="contact-info">
                <span>📞 (414) 857 - 0107</span>
                <span>✉️ yummy@bistrobliss</span>
              </div>
              <div className="social-links">
                <a href="#" className="social-link">
                  🐦
                </a>
                <a href="#" className="social-link">
                  📘
                </a>
                <a href="#" className="social-link">
                  📷
                </a>
                <a href="#" className="social-link">
                  📌
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <img src="/placeholder.svg?height=40&width=40" alt="Bistro Bliss" className="logo-img" />
              <span className="logo-text">Bistro Bliss</span>
            </div>
            <nav className="nav">
              <a href="/" className="nav-link active">
                Home
              </a>
              <a href="/about" className="nav-link">
                About
              </a>
              <a href="/menu" className="nav-link">
                Menu
              </a>
              <a href="/book" className="nav-link">
                Book table
              </a>
              <a href="/contact" className="nav-link">
                Contact
              </a>
            </nav>
            =
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Contact Us</h1>
            <p className="hero-description">
              We consider all the drivers of change gives you the components you need to change to create a truly
              happens.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Write a subject"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your message"
                  className="form-textarea"
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                Send
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            <div className="info-item">
              <h3 className="info-title">Call Us:</h3>
              <p className="info-content phone">+1-234-567-8900</p>
            </div>
            <div className="info-item">
              <h3 className="info-title">Hours:</h3>
              <div className="info-content">
                <p>Mon-Fri: 11am - 8pm</p>
                <p>Sat, Sun: 9am - 10pm</p>
              </div>
            </div>
            <div className="info-item">
              <h3 className="info-title">Our Location:</h3>
              <div className="info-content">
                <p>123 Bridge Street</p>
                <p>Nowhere Land, LA 12345</p>
                <p>United States</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <img src="/placeholder.svg?height=40&width=40" alt="Bistro Bliss" className="logo-img" />
                <span className="logo-text">Bistro Bliss</span>
              </div>
              <p className="footer-description">
                In the new era of technology we look a future with certainty and pride to for our company and.
              </p>
              <div className="social-links">
                <a href="#" className="social-link">
                  🐦
                </a>
                <a href="#" className="social-link">
                  📘
                </a>
                <a href="#" className="social-link">
                  📷
                </a>
                <a href="#" className="social-link">
                  📌
                </a>
              </div>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">Pages</h3>
              <ul className="footer-links">
                <li>
                  <a href="#" className="footer-link">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Delivery
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">Utility Pages</h3>
              <ul className="footer-links">
                <li>
                  <a href="#" className="footer-link">
                    Start Here
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Styleguide
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Password Protected
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    404 Not Found
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Licenses
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Changelog
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    View More
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">Follow Us On Instagram</h3>
              <div className="instagram-grid">
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="copyright">Copyright © 2023 Hashtag Developer. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Contact
