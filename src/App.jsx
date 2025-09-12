import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [currentProductPage, setCurrentProductPage] = useState(0);

  const heroSlides = [
    { id: 0, image: '/src/assets/hero_background.webp', title: 'Your Memories, Your Masterpiece', subtitle: 'Turn special moments into timeless art—because your walls deserve a personal touch.' },
    // Add more hero slides if available from analysis, otherwise keep one for now
  ];

  const products = [
    { id: 0, image: '/src/assets/new_in_1.webp', name: 'Mushroom-Medley', price: 'Rs 899/-' },
    { id: 1, image: '/src/assets/new_in_2.webp', name: 'Bridge-over-a-Pond-of-Water-Lilies', price: 'Rs 899/-' },
    { id: 2, image: '/src/assets/new_in_3.webp', name: 'Bat-Buddy', price: 'Rs 899/-' },
    { id: 3, image: '/src/assets/new_in_4.webp', name: 'Abstract6', price: 'Rs 899/-' },
    // Add more products as needed
  ];

  const productsPerPage = 4; // Assuming 4 products per page in the carousel
  const totalProductPages = Math.ceil(products.length / productsPerPage);

  const handleHeroPaginationClick = (index) => {
    setCurrentHeroSlide(index);
  };

  const handleProductPaginationClick = (index) => {
    setCurrentProductPage(index);
  };

  return (
    <div className="app-container">
      {/* Left Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo-section">
          <img src="/src/assets/wall_and_tone_logo.png" alt="Wall & Tone Logo" className="logo" />
        </div>
        <nav className="main-nav">
          <ul>
            <li><a href="#">Search</a></li>
            <li><a href="#">Our Collections</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Create With AI</a></li>
            <li><a href="#">For Business</a></li>
            <li><a href="#">Personalize</a></li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <a href="#" className="login-button">Login</a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Top Right Utility Icons */}
        <header className="utility-header">
          <div className="utility-icons">
            <button className="icon-button"><img src="/src/assets/history_icon.png" alt="History" /></button>
            <a href="#" className="icon-link"><img src="/src/assets/cart_icon.png" alt="Cart" /></a>
            <a href="#" className="icon-link"><img src="/src/assets/wishlist_icon.png" alt="Wishlist" /></a>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero-section">
          <img src={heroSlides[currentHeroSlide].image} alt={heroSlides[currentHeroSlide].title} className="hero-background-image" />
          <div className="hero-content">
            <h1>{heroSlides[currentHeroSlide].title}</h1>
            <p>{heroSlides[currentHeroSlide].subtitle}</p>
            <button className="cta-button">Create Your Wall Art</button>
            <div className="carousel-pagination">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  className={index === currentHeroSlide ? 'active' : ''}
                  onClick={() => handleHeroPaginationClick(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* New In Section */}
        <section className="new-in-section">
          <h2>New In</h2>
          <div className="product-carousel">
            {products.slice(currentProductPage * productsPerPage, (currentProductPage + 1) * productsPerPage).map(product => (
              <div className="product-item" key={product.id}>
                <img src={product.image} alt={product.name} />
                <p>{product.name}<br/>Starting From {product.price}</p>
              </div>
            ))}
          </div>
          <div className="carousel-pagination">
            {Array.from({ length: totalProductPages }).map((_, index) => (
              <button
                key={index}
                className={index === currentProductPage ? 'active' : ''}
                onClick={() => handleProductPaginationClick(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </section>

        {/* Art for Every Corner Section */}
        <section className="art-for-every-corner-section">
          <h2>Art for Every Corner</h2>
          <p>No more boring walls! Whether it’s your living room, office, café, hotel, or even that awkward empty hallway, the right wall art and frames can instantly transform any space. Go bold with pop art, keep it classy with monochromes, or add a touch of nostalgia with vintage prints — whatever your vibe, we’ve got a piece for it. From sleek modern frames to timeless classics, let’s turn your walls into conversation starters!</p>
          <button className="cta-button">Explore Collection</button>
          <div className="image-gallery">
            <img src="/src/assets/art_bedroom.webp" alt="Art in Bedroom" />
            <img src="/src/assets/art_office.webp" alt="Art in Office" />
            <img src="/src/assets/art_cafe.webp" alt="Art in Cafe" />
          </div>
        </section>

        {/* Turn Your Favorite Moments into Wall Art Section */}
        <section className="favorite-moments-section">
          <h2>Turn Your Favorite Moments into Wall Art</h2>
          <img src="/src/assets/favorite_moments.webp" alt="Turn Your Favorite Moments into Wall Art" />
          <button className="cta-button">Create Your Wall Art</button>
        </section>

        {/* AI-Powered Art Creation Section */}
        <section className="ai-creation-section">
          <h2>AI-Powered Art Creation</h2>
          <p>Discover the art of personalization with our AI-powered design tool. Whether you're looking for the perfect frame or canvas, our intelligent system helps you craft a masterpiece that complements your style and space effortlessly. Choose from a variety of sizes, materials, and finishes to bring your vision to life—all in just a few clicks!</p>
          <button className="cta-button">Create with AI</button>
          <img src="/src/assets/ai_art_creation.webp" alt="AI Art Creation" />
        </section>

        {/* See the Perfect Fit Before You Commit Section */}
        <section className="perfect-fit-section">
          <h2>See the Perfect Fit Before You Commit</h2>
          <p>No more guessing if that piece of art will look good in your room. Upload a photo of your wall, select your favorite frame, and see how the art transforms your space. It's the simplest way to ensure your new piece fits perfectly in your home, office, or business.</p>
          <p className="coming-soon">Coming Soon !</p>
          <img src="/src/assets/perfect_fit.webp" alt="See the Perfect Fit" />
        </section>

        {/* Footer Section */}
        <footer className="footer">
          <div className="footer-column">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="#">Track Your Order</a></li>
              <li><a href="#">Shipping & Delivery</a></li>
              <li><a href="#">Return & Exchange</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <p>+91-9226 735 394</p>
            <p>hello@wallandtone.com</p>
            <address>
              P.I No 18, 19, 20, First Floor, Near BPCL, MIDC, Jalgaon, 425001, Maharashtra
            </address>
          </div>
          <div className="footer-column">
            <h3>Notice</h3>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Social</h3>
            <div className="social-icons">
              <a href="#" aria-label="Instagram"><img src="/src/assets/instagram_icon.png" alt="Instagram" /></a>
              <a href="#" aria-label="Pinterest"><img src="/src/assets/pinterest_icon.png" alt="Pinterest" /></a>
              <a href="#" aria-label="WhatsApp"><img src="/src/assets/whatsapp_icon.png" alt="WhatsApp" /></a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;

