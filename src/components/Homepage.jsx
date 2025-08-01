import { Clock, Utensils, Award } from "lucide-react"
import "./Style/Homepage.css"

const Homepage = () => {
  return (
    <div className="homepage">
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
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">Best food for your taste</h1>
              <p className="hero-description">
                Discover delectable cuisine and unforgettable moments in our welcoming, culinary haven.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary">Book A Table</button>
                <button className="btn btn-secondary">Explore Menu</button>
              </div>
            </div>
            <div className="hero-images">
              <img src="/placeholder.svg?height=200&width=200" alt="Food" className="hero-img" />
              <img src="/placeholder.svg?height=200&width=200" alt="Food" className="hero-img" />
              <img src="/placeholder.svg?height=200&width=200" alt="Food" className="hero-img" />
              <img src="/placeholder.svg?height=200&width=200" alt="Food" className="hero-img" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-images">
              <img src="/placeholder.svg?height=250&width=200" alt="Fresh ingredients" className="about-img" />
              <img src="/placeholder.svg?height=250&width=200" alt="Chef cooking" className="about-img" />
            </div>
            <div className="about-text">
              <h2 className="section-title">We provide healthy food for your family.</h2>
              <p className="about-description">
                Our story began with a vision to create a unique dining experience that merges fine dining, exceptional
                service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots
                while infusing a global palate.
              </p>
              <p className="about-description">
                At place, we believe that dining is not just about food, but also about the overall experience. Our
                staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.
              </p>
              <button className="btn btn-secondary">More About Us</button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <div className="services-header">
            <h2 className="section-title">We also offer unique services for your events</h2>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Caterings" className="service-img" />
              <h3 className="service-title">Caterings</h3>
              <p className="service-description">
                In the new era of technology we look in the future with certainty for life.
              </p>
            </div>
            <div className="service-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Birthdays" className="service-img" />
              <h3 className="service-title">Birthdays</h3>
              <p className="service-description">
                In the new era of technology we look in the future with certainty for life.
              </p>
            </div>
            <div className="service-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Weddings" className="service-img" />
              <h3 className="service-title">Weddings</h3>
              <p className="service-description">
                In the new era of technology we look in the future with certainty for life.
              </p>
            </div>
            <div className="service-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Events" className="service-img" />
              <h3 className="service-title">Events</h3>
              <p className="service-description">
                In the new era of technology we look in the future with certainty for life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="delivery">
        <div className="container">
          <div className="delivery-content">
            <div className="delivery-images">
              <img src="/placeholder.svg?height=300&width=250" alt="Chef" className="delivery-img-main" />
              <div className="delivery-img-side">
                <img src="/placeholder.svg?height=140&width=250" alt="Food" className="delivery-img-small" />
                <img src="/placeholder.svg?height=140&width=250" alt="Food" className="delivery-img-small" />
              </div>
            </div>
            <div className="delivery-text">
              <h2 className="section-title">Fastest Food Delivery in City</h2>
              <p className="delivery-description">
                Our visual design lets users know what to expect and how to react. It includes the aesthetic of the
                site, from the layout to the color scheme.
              </p>
              <div className="delivery-features">
                <div className="delivery-feature">
                  <Clock className="feature-icon" />
                  <span>Delivery within 30 minutes</span>
                </div>
                <div className="delivery-feature">
                  <Award className="feature-icon" />
                  <span>Best Offer & Prices</span>
                </div>
                <div className="delivery-feature">
                  <Utensils className="feature-icon" />
                  <span>Online Services Available</span>
                </div>
              </div>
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

      {/* Blog Section */}
      <section className="blog">
        <div className="container">
          <div className="blog-header">
            <h2 className="section-title">Our Blog & Articles</h2>
            <button className="btn btn-primary">Read All Articles</button>
          </div>
          <div className="blog-grid">
            <div className="blog-card">
              <img src="/placeholder.svg?height=200&width=400" alt="Blog post" className="blog-img" />
              <div className="blog-content">
                <p className="blog-date">January 3, 2023</p>
                <h3 className="blog-title">
                  The secret tips & tricks to prepare a perfect burger & pizza for our customers
                </h3>
                <p className="blog-excerpt">
                  Lorem ipsum dolor sit amet consectetur of a adipiscing elitilmim semper adipiscing massa gravida nisi
                  cras enim quis nibholm varius amet gravida ut facilisis neque egestas.
                </p>
              </div>
            </div>
            <div className="blog-card">
              <img src="/placeholder.svg?height=200&width=400" alt="Blog post" className="blog-img" />
              <div className="blog-content">
                <p className="blog-date">January 3, 2023</p>
                <h3 className="blog-title">How to prepare the perfect french fries in an air fryer</h3>
              </div>
            </div>
            <div className="blog-card">
              <img src="/placeholder.svg?height=200&width=400" alt="Blog post" className="blog-img" />
              <div className="blog-content">
                <p className="blog-date">January 3, 2023</p>
                <h3 className="blog-title">How to prepare delicious chicken tenders</h3>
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

export default Homepage
