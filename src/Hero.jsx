import { Link } from "react-router-dom";
import "./App.css";

function Hero() {
  const handleScrollToProjects = () => {
  const section = document.getElementById("projects");

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          👋 Welcome to my Portfolio
        </span>

        <h3>Hello, I'm</h3>

        <h1>
          Shahzaib <span>Idrees</span>
        </h1>

        <h2>
          eCommerce Developer • Shopify • WordPress • SEO & Meta Ads
        </h2>

        <p>
  Computer Science Graduate with hands-on experience as an
  <strong>eCommerce Developer (Shopify, WordPress, WooCommerce)</strong>, alongside
  <strong>SEO, Meta Ads, and eCommerce operations</strong>. Skilled in building
  responsive websites, customizing themes, integrating plugins, and optimizing
  store performance. Passionate about e-commerce and eager to contribute to
  impactful projects within a collaborative team while continuously expanding my
  expertise.
</p>

        <div className="hero-buttons">
         
         <Link to="/contact" className="primary-btn">
  Contact Me
</Link>
         <button
  className="secondary-btn"
  onClick={handleScrollToProjects}
>
  View Projects
</button>
        </div>

      </div>

      <div className="hero-image">

        <div className="image-circle">

          <img
  src="https://cdn.shopify.com/s/files/1/0655/9501/5247/files/bb725285-0c14-4107-9741-819c1262db75.png?v=1784917607"
  alt="Developer"
/>

        </div>

      </div>

    </section>
  );
}

export default Hero;