import AmazonLogo from "./AmazonLogo";

function LoginPage({ onLogin, onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    if (name && email) {
      onLogin({ name, email });
    }
  };

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className="login-panel">
        <div className="login-header">
          <h2>Sign In</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="login-body">
          <div className="logo login-logo">
            <AmazonLogo dark={true} />
          </div>
          <h3>Welcome back</h3>
          <p
            style={{ color: "#565959", fontSize: "13px", marginBottom: "20px" }}
          >
            Sign in to your Amazon account
          </p>
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label>Your name</label>
              <input
                type="text"
                name="name"
                placeholder="First and last name"
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <button type="submit" className="login-submit-btn">
              Sign In
            </button>
          </form>
          <p
            style={{
              fontSize: "12px",
              color: "#565959",
              marginTop: "16px",
              textAlign: "center",
            }}
          >
            By signing in you agree to Amazon's conditions of use.
          </p>
        </div>
      </div>
    </>
  );
}

export default LoginPage;
