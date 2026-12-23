import "../styles/hero.css";

const Hero = () => {
  return (
    <section className="hero-section">

      <div className="hero-content">

        <p className="hero-label">
          YOUR EVERYDAY MARKETPLACE
        </p>

        <h1>
          Everything You Need.
          <br />
          All in One Place.
        </h1>

        <p className="hero-description">
          Explore a wide range of products across technology,
          fashion, home essentials and more.
        </p>

      </div>

     <div className="hero-image">
        <img src="/images/banner.jpg" alt="Electronics, clothing, footwear and home products" className="hero-image"/>
      </div>
    </section>
  );
};

export default Hero;