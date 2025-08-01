import { Phone, Mail, MapPin, Play, Utensils, ShoppingCart, Truck } from "lucide-react"
import "./Style/about.css"

const About = () => {
  return (
    <div className="about-page">
      {/* Header */}
      <header className="header">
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

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div className="hero-image">
              <img src="/placeholder.svg?height=400&width=600" alt="Delicious breakfast" className="hero-img" />
              <div className="contact-card">
                <h3 className="contact-title">Come and visit us</h3>
                <div className="contact-info">
                  <div className="contact-item">
                    <Phone className="contact-icon" />
                    <span>(414) 857 - 0107</span>
                  </div>
                  <div className="contact-item">
                    <Mail className="contact-icon" />
                    <span>happytummy@restaurant.com</span>
                  </div>
                  <div className="contact-item">
                    <MapPin className="contact-icon" />
                    <span>837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-text">
              <h1 className="hero-title">We provide healthy food for your family.</h1>
              <p className="hero-description">
                Our story began with a vision to create a unique dining experience that merges fine dining, exceptional
                service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots
                while infusing a global palate.
              </p>
              <p className="hero-description">
                At place, we believe that dining is not just about food, but also about the overall experience. Our
                staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section">
        <div className="video-overlay">
          <div className="container">
            <div className="video-content">
              <button className="play-button">
                <Play className="play-icon" />
              </button>
              <h2 className="video-title">Feel the authentic & original taste from us</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Utensils className="feature-icon" />
              </div>
              <h3 className="feature-title">Multi Cuisine</h3>
              <p className="feature-description">
                In the new era of technology we look in the future with certainty life.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <ShoppingCart className="feature-icon" />
              </div>
              <h3 className="feature-title">Easy To Order</h3>
              <p className="feature-description">
                In the new era of technology we look in the future with certainty life.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Truck className="feature-icon" />
              </div>
              <h3 className="feature-title">Fast Delivery</h3>
              <p className="feature-description">
                In the new era of technology we look in the future with certainty life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="statistics">
        <div className="container">
          <div className="statistics-content">
            <div className="statistics-text">
              <h2 className="statistics-title">A little information for our valuable guest</h2>
              <p className="statistics-description">
                At place, we believe that dining is not just about food, but also about the overall experience. Our
                staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.
              </p>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">3</div>
                  <div className="stat-label">Locations</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">1995</div>
                  <div className="stat-label">Founded</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">65+</div>
                  <div className="stat-label">Staff Members</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">100%</div>
                  <div className="stat-label">Satisfied Customers</div>
                </div>
              </div>
            </div>
            <div className="statistics-image">
              <img src="/placeholder.svg?height=400&width=400" alt="Chef preparing food" className="stats-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="testimonials-header">
            <h2 className="section-title">What Our Customers Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-quote">"The best restaurant"</p>
              <p className="testimonial-text">
                Last night, we dined at place and were simply blown away. From the moment we stepped in, we were
                enveloped in an inviting atmosphere and greeted with warm smiles.
              </p>
              <div className="testimonial-author">
                <img src="/placeholder.svg?height=50&width=50" alt="Customer" className="author-img" />
                <div className="author-info">
                  <h4 className="author-name">Sophire Robson</h4>
                  <p className="author-location">Los Angeles, CA</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-quote">"Simply delicious"</p>
              <p className="testimonial-text">
                Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect
                venue for our anniversary dinner. Each dish was prepared and beautifully presented.
              </p>
              <div className="testimonial-author">
                <img src="/placeholder.svg?height=50&width=50" alt="Customer" className="author-img" />
                <div className="author-info">
                  <h4 className="author-name">Matt Cannon</h4>
                  <p className="author-location">San Diego, CA</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-quote">"One of a kind restaurant"</p>
              <p className="testimonial-text">
                The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short
                of extraordinary. The food was the highlight of our evening. Highly recommended.
              </p>
              <div className="testimonial-author">
                <img src="/placeholder.svg?height=50&width=50" alt="Customer" className="author-img" />
                <div className="author-info">
                  <h4 className="author-name">Andy Smith</h4>
                  <p className="author-location">San Francisco, CA</p>
                </div>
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
                  <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="social-link">
                  <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a href="#" className="social-link">
                  <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      fillRule="evenodd"
                      d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.5 13.559 3.5 12.017s.698-2.878 1.626-3.674c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.796 1.626 2.132 1.626 3.674s-.698 2.878-1.626 3.674c-.875.807-2.026 1.297-3.323 1.297z"
                      clipRule="evenodd"
                    />
                  </svg>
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
              <h3 className="footer-title">Follow us on Instagram</h3>
              <div className="instagram-grid">
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
                <img src="/placeholder.svg?height=80&width=80" alt="Instagram" className="instagram-img" />
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="copyright">Copyright © 2023 Bistro Bliss. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default About
