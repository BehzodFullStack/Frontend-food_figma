import { useState } from "react"
import "./Style/menu.css"

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All")

  const categories = ["All", "Breakfast", "Main Dishes", "Drinks", "Desserts"]

  const menuItems = [
    {
      id: 1,
      name: "Fried Eggs",
      price: 9.99,
      category: "Breakfast",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    },
    {
      id: 2,
      name: "Hawaiian Pizza",
      price: 15.99,
      category: "Main Dishes",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    },
    {
      id: 3,
      name: "Martinez Cocktail",
      price: 7.25,
      category: "Drinks",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    },
    {
      id: 4,
      name: "Butterscotch Cake",
      price: 20.99,
      category: "Desserts",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    },
    {
      id: 5,
      name: "Mint Lemonade",
      price: 5.89,
      category: "Drinks",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    },
    {
      id: 6,
      name: "Chocolate Icecream",
      price: 18.05,
      category: "Desserts",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    },
    {
      id: 7,
      name: "Cheese Burger",
      price: 12.55,
      category: "Main Dishes",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    },
    {
      id: 8,
      name: "Classic Waffles",
      price: 12.99,
      category: "Desserts",
      image: "/placeholder.svg?height=200&width=300",
      description: "Made with eggs, lettuce, salt, oil and other ingredients."
    }
  ]

  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  const deliveryApps = [
    { name: "Uber Eats", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Grubhub", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Postmates", logo: "/placeholder.svg?height=40&width=120" },
    { name: "DoorDash", logo: "/placeholder.svg?height=40&width=120" },
    { name: "foodpanda", logo: "/placeholder.svg?height=40&width=120" },
    { name: "deliveroo", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Instacart", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Just Eat", logo: "/placeholder.svg?height=40&width=120" },
    { name: "DiDi Food", logo: "/placeholder.svg?height=40&width=120" }
  ]

  return (
    <div className="menu-page">
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-top-content">
              <div className="contact-info">
                <span>(414) 857 - 0107</span>
                <span>yummy@bistrobliss</span>
              </div>
              <div className="social-links">
                <a href="#" className="social-link">📱</a>
                <a href="#" className="social-link">📘</a>
                <a href="#" className="social-link">📷</a>
                <a href="#" className="social-link">🐦</a>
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

      {/* Hero Section */}
      <section className="menu-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Our Menu</h1>
            <p className="hero-description">
              We consider all the drivers of change gives you the components you need to change to create a truly happens.
            </p>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="menu-categories">
        <div className="container">
          <div className="categories-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-tab ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="menu-items">
        <div className="container">
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <div key={item.id} className="menu-item">
                <div className="item-image">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="menu-img" />
                </div>
                <div className="item-content">
                  <div className="item-price">${item.price}</div>
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Apps Section */}
      <section className="delivery-apps">
        <div className="container">
          <div className="delivery-content">
            <div className="delivery-text">
              <h2 className="delivery-title">You can order through apps</h2>
              <p className="delivery-description">
                Lorem ipsum dolor sit amet consectetur adipiscing elit enim bibendum sed et aliquet aliquet risus tempor semper.
              </p>
            </div>
            <div className="apps-grid">
              {deliveryApps.map((app, index) => (
                <div key={index} className="app-logo">
                  <img src={app.logo || "/placeholder.svg"} alt={app.name} className="app-img" />
                </div>
              ))}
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
                <a href="#" className="social-link">🐦</a>
                <a href="#" className="social-link">📘</a>
                <a href="#" className="social-link">📷</a>
                <a href="#" className="social-link">📌</a>
              </div>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">BookTable</h3>
              <ul className="footer-links">
                <li><a href="#" className="footer-link">Home</a></li>
                <li><a href="#" className="footer-link">About</a></li>
                <li><a href="#" className="footer-link">Menu</a></li>
                <li><a href="#" className="footer-link">Pricing</a></li>
                <li><a href="#" className="footer-link">Blog</a></li>
                <li><a href="#" className="footer-link">Contact</a></li>
                <li><a href="#" className="footer-link">Delivery</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">Book table</h3>
              <ul className="footer-links">
                <li><a href="#" className="footer-link">Start Here</a></li>
                <li><a href="#" className="footer-link">Styleguide</a></li>
                <li><a href="#" className="footer-link">Password Protected</a></li>
                <li><a href="#" className="footer-link">404 Not Found</a></li>
                <li><a href="#" className="footer-link">Licenses</a></li>
                <li><a href="#" className="footer-link">Changelog</a></li>
                <li><a href="#" className="footer-link">View More</a></li>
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

export default Menu
