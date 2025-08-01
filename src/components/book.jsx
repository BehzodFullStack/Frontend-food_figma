"use client"

import { useState } from "react"
import "./Style/book.css"

const BookTable = () => {
  const [formData, setFormData] = useState({
    date: "",
    time: "06:30 PM",
    name: "",
    phone: "",
    totalPerson: "1 Person",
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
    console.log("Booking submitted:", formData)
    // Handle form submission here
    alert("Table booked successfully!")
  }

  const timeOptions = ["06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM"]

  const personOptions = ["1 Person", "2 Persons", "3 Persons", "4 Persons", "5 Persons", "6+ Persons"]

  return (
    <div className="book-table-page">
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
            
          </div>
        </div>
      </header>

      {/* Main Content with Map Background */}
      <main className="main-content">
        <div className="map-background">
          <img src="/placeholder.svg?height=800&width=1200" alt="Map" className="map-img" />
        </div>
        <div className="content-overlay">
          <div className="container">
            <div className="booking-section">
              <div className="booking-header">
                
                <p className="booking-description">
                  We consider all the drivers of change gives you the components you need to change to create a truly
                  happens.
                </p>
              </div>

              <div className="booking-form-container">
                <form className="booking-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date" className="form-label">
                        Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="form-input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="time" className="form-label">
                        Time
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="form-select"
                        required
                      >
                        {timeOptions.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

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
                      <label htmlFor="phone" className="form-label">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="x-xxx-xxx-xxxx"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="totalPerson" className="form-label">
                      Total Person
                    </label>
                    <select
                      id="totalPerson"
                      name="totalPerson"
                      value={formData.totalPerson}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      {personOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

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

export default BookTable
