function CategoryCards() {
  const rows = [
    [
      {
        title: "Mother's Day gifting",
        items: [
          {
            label: "Beauty gifts",
            img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop",
          },
          {
            label: "Cozy gifts",
            img: "https://images-eu.ssl-images-amazon.com/images/G/53/Amazon.za/Events/2026/Mothers_day/Mothers_days_186x116_Cozy._SY116_CB780402600_.jpg",
          },
          {
            label: "Home gifts",
            img: "https://m.media-amazon.com/images/G/53/Amazon.za/Events/2026/Mothers_day/Mothers_days_434x290_Hk._CB782057736_UC432,290_.jpg",
          },
          {
            label: "Gift Cards",
            img: "https://m.media-amazon.com/images/G/53/RBSxFELA/Mothers-Day/Gift_Card_MD_1._CB780583176_UC432,290_.jpg",
          },
        ],
        link: "Shop now",
      },
      {
        title: "Shop Headphones & Speakers",
        items: [
          {
            label: "Headphones",
            img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop",
          },
          {
            label: "Portable Speakers",
            img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=150&h=150&fit=crop",
          },
          {
            label: "Home Audio",
            img: "https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/Home_speake_0.5x._SY116_CB546936069_.jpg",
          },
          {
            label: "Earbuds",
            img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=150&h=150&fit=crop",
          },
        ],
        link: "Discover more",
      },
      {
        title: "Shop deals on Electrical",
        items: [
          {
            label: "Fans",
            img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop",
          },
          {
            label: "Appliances",
            img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop",
          },
          {
            label: "Lighting",
            img: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=150&h=150&fit=crop",
          },
          {
            label: "Power",
            img: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=150&h=150&fit=crop",
          },
        ],
        link: "Discover More",
      },
      {
        title: "Sign in for your best experience",
        isSignIn: true,
      },
    ],
    [
      {
        title: "Shop Gaming",
        items: [
          {
            label: "Consoles",
            img: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=150&h=150&fit=crop",
          },
          {
            label: "Controllers",
            img: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=150&h=150&fit=crop",
          },
          {
            label: "Gaming Screens",
            img: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=150&h=150&fit=crop",
          },
          {
            label: "Headsets",
            img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop",
          },
        ],
        link: "Shop now",
      },
      {
        title: "Refresh your space",
        items: [
          {
            label: "Bedding",
            img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=150&h=150&fit=crop",
          },
          {
            label: "Kitchen Essentials",
            img: "https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/Homepage/AppliancesBeauty_Cat_C._SY116_CB789840663_.jpg",
          },
          {
            label: "Furniture",
            img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=150&h=150&fit=crop",
          },
          {
            label: "Lighting",
            img: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=150&h=150&fit=crop",
          },
        ],
        link: "Discover more",
      },
      {
        title: "Top deals in Sports",
        items: [
          {
            label: "Running",
            img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop",
          },
          {
            label: "Yoga",
            img: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=150&h=150&fit=crop",
          },
          {
            label: "Cycling",
            img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=150&h=150&fit=crop",
          },
          {
            label: "Fitness",
            img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop",
          },
        ],
        link: "See more",
      },
      {
        title: "Shop Beauty & Skincare",
        items: [
          {
            label: "Skincare",
            img: "https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/6cards/skincare_cc0.5x._SY304_CB782353703_.jpg",
          },
          {
            label: "Makeup",
            img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=150&h=150&fit=crop",
          },
          {
            label: "Fragrance",
            img: "https://m.media-amazon.com/images/I/31xyNNsfHxL._AC_SR480,440_.jpg",
          },
          {
            label: "Hair Care",
            img: "https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/BuzzDeals/hAIR_cARE_CCBAU_Cat_Card_1._SY304_CB789639563_.jpg",
          },
        ],
        link: "Discover more",
      },
    ],
  ];

  return (
    <div className="category-cards-section">
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="category-cards-grid"
          style={{ marginBottom: rowIndex === 0 ? "16px" : "0" }}
        >
          {row.map((card, index) => (
            <div key={index} className="category-card">
              <h3 className="category-card-title">{card.title}</h3>
              {card.isSignIn ? (
                <div className="signin-card-content">
                  <img
                    src="https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/NY_nta_promo_ad_topper._CB774113522_.jpg"
                    alt="Sign in promotion"
                    style={{ width: "100%", borderRadius: "4px" }}
                  />
                  <button className="signin-btn">Sign in securely</button>
                </div>
              ) : (
                <>
                  <div className="category-card-grid">
                    {card.items.map((item, i) => (
                      <div key={i} className="category-card-item">
                        <img src={item.img} alt={item.label} />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <a href="#" className="category-card-link">
                    {card.link}
                  </a>
                </>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default CategoryCards;
