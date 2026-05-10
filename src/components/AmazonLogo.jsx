function AmazonLogo({ dark = false }) {
  const textColor = dark ? "#232f3e" : "white";

  return (
    <>
      <div className="logo-top-row">
        <span className="logo-text" style={{ color: textColor }}>
          amazon
        </span>
        <span className="logo-coza" style={{ color: textColor }}>
          .co.za
        </span>
      </div>
      <svg
        className="logo-arrow"
        viewBox="0 0 100 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 12 Q30 22 70 14 Q82 10 88 4"
          stroke="#ff9900"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M83 2 Q90 4 88 12"
          stroke="#ff9900"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}

export default AmazonLogo;
