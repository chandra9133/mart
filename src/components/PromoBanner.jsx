
import { ArrowRight } from "lucide-react";
import "../styles/promo.css";

const PromoBanner = () => {
  return (
    <section className="promo-section">

      <div className="promo-content">

        <p className="promo-label">
          SPECIAL OFFER
        </p>

        <h2>
          Upgrade Your Lifestyle
          <br />
          With Amazing Deals
        </h2>

        <p className="promo-description">
          Discover great products across electronics,
          fashion and home essentials at attractive prices.
        </p>

        <button className="promo-button">
          Explore Collection
          <ArrowRight size={17} />
        </button>

      </div>

      <div className="promo-highlight">
        <span>UP TO</span>
        <strong>40%</strong>
        <span>OFF</span>
      </div>

    </section>
  );
};

export default PromoBanner;
