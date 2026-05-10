import AmazonLogo from "./AmazonLogo";

function Footer() {
  return (
    <footer className="footer">

      {/* BACK TO TOP */}
      <div
        className="footer-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to top
      </div>

      {/* MAIN LINK COLUMNS */}
      <div className="footer-links">
        <div className="footer-col">
          <h3>Get to Know Us</h3>
          <a href="#">About Amazon</a>
          <a href="#">About Amazon.co.za</a>
          <a href="#">Careers</a>
          <a href="#">Press Releases</a>
          <a href="#">Amazon Science</a>
          <a href="#">Corporate Responsibility</a>
        </div>
        <div className="footer-col">
          <h3>Make Money with Us</h3>
          <a href="#">Sell on Amazon</a>
          <a href="#">Sell Under Amazon Accelerator</a>
          <a href="#">Protect &amp; Build Your Brand</a>
          <a href="#">Advertise Your Products</a>
          <a href="#">Self-Publish with KDP</a>
          <a href="#">Become an Affiliate</a>
        </div>
        <div className="footer-col">
          <h3>Amazon Payment Products</h3>
          <a href="#">Amazon Business Card</a>
          <a href="#">Shop with Points</a>
          <a href="#">Reload Your Balance</a>
          <a href="#">Amazon Currency Converter</a>
        </div>
        <div className="footer-col">
          <h3>Let Us Help You</h3>
          <a href="#">Your Account</a>
          <a href="#">Your Orders</a>
          <a href="#">Shipping Rates &amp; Policies</a>
          <a href="#">Returns &amp; Replacements</a>
          <a href="#">Manage Your Content and Devices</a>
          <a href="#">Amazon Assistant</a>
          <a href="#">Help</a>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="footer-divider" />

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <div className="footer-bottom-logo">
          <div className="logo footer-logo">
            <AmazonLogo />
          </div>
          <span className="footer-co">.co.za</span>
        </div>

        <div className="footer-bottom-links">
          <a href="#">Conditions of Use</a>
          <a href="#">Privacy Notice</a>
          <a href="#">Interest-Based Ads</a>
        </div>

        <p className="footer-copyright">
          © 1996–2026, Amazon.com, Inc. or its affiliates
        </p>
      </div>

    </footer>
  );
}

export default Footer;
