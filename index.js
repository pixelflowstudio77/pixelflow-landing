// Portfolio filter
const tabs = document.querySelectorAll(".tab");
const items = document.querySelectorAll(".portfolio-item");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const category = tab.dataset.category;
    items.forEach(item => {
      if (category === "all" || item.dataset.category === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Portfolio Data
const portfolioData = {
  poster1: {
    imgs: [
      "Biryani Poster.png",
      "Jop advert Poster.png",
      "Hotel Flyers.png",
      "Nutrition 2.png",
      "cleaning service poster.png",
      "Threads inspo.png"
    ],
    texts: [
      "This design was chosen to create an immediate, mouth-watering impact by featuring a large, vibrant, and appetizing image of the Chicken Biryani centered in the frame. The bright, high-contrast colors vibrant orange and deep green are attention-grabbing and energetic, conveying a sense of flavor and freshness. The layout is simple and direct, ensuring that essential information like the product name, working hours, and contact details is clear and easy for potential customers to find and use.",
      "The poster employs a corporate and trustworthy color scheme (deep blue, white, and a pop of yellow/orange) to establish a professional company image. The image of the smiling, professional young woman helps the target audience of ambitious students/graduates visualize themselves in the role and creates a welcoming, aspirational tone. The clean division of text into sections for the positions, duration, qualifications, and application details ensures all critical information required by a job applicant is presented clearly and logically.",
      "The flyer combines a sophisticated, modern color palette of deep blue and light sky blue with professional photography to convey a sense of luxury and comfort. The large, prominent image of the hotel exterior establishes the premium setting, while the interior shots clearly showcase the room quality and pricing structure (Regular vs. Luxury), allowing the audience to make an informed booking decision. The bold Discount Up To: 50% OFF acts as a powerful call-to-action, directly incentivizing immediate room reservations",
      "This design uses bright, healthy colors (vibrant green and yellow) to immediately communicate wellness and energy. The central image of the fresh fruit salad bowl is highly appealing and serves as a direct visual metaphor for health and dietary improvement, instantly attracting individuals concerned with their well-being. The layout clearly separates the What to expect services from the list of Conditions we attend to, ensuring that both prospective clients seeking proactive lifestyle changes and those needing specific medical dietary support can quickly find the relevant information.",
      "This design utilizes a clean, deep blue background with a contrasting white and yellow palette to evoke professionalism, trust, and cleanliness. The main image, featuring cleaning tools and a person in work gear, directly illustrates the service being offered, reinforcing the headline: Making your home, clean and fresh. The layout is simple, listing the core services (House Cleaning, Laundry, Ironing, Dish Washing) in bullet points for quick readability and prominently featuring the contact number to facilitate immediate bookings.",
      "This church event poster is designed to be inspirational and high-quality, blending professional photography with dynamic, modern typography to appeal to a wide audience. The use of a bright, clean white background emphasizes the bold, gradient-filled text (red, orange, and yellow) for key information like UNITED POSSESSION, which creates an uplifting, spiritual feel. Featuring professional, smiling portraits of the two Reverends adds credibility and a welcoming, personal connection, while the clear placement of the time, date, and address ensures all essential event logistics are easy to locate."
    ]
  },
  logo1: {
    imgs: [
      "Cielo logo-01.png",
      "Econova logo-01.png",
      "Walletpro Logo Brandmark-01.png",
    ],
    texts: [
      "This logo concept is built on simplicity and elegance to convey a high-end, contemporary feel suitable for interior design. The use of a minimalist, rounded sans-serif typeface for Cielo suggests comfort, modern sophistication, and approachability. The deep, rich burgundy/maroon color against the off-white background signifies luxury, warmth, and quality craftsmanship, appealing directly to the discerning client base for furniture and decor. The overall design aims for a timeless, clean aesthetic that will complement, rather than compete with, the beautiful interiors the brand creates.",
      "The Econova logo uses a bold, friendly, and approachable sans-serif typeface to convey a modern, innovative, and user-friendly brand personality. The choice of a vibrant, electric blue color suggests intelligence, reliability, and technology, making it suitable for a company focused on economy, innovation, or a new digital product. The simple, solid wordmark achieves high visibility and memorability without relying on complex iconography, focusing instead on a clean and direct brand identity.",
      "This logo is designed to communicate security, technology, and professionalism for a financial or digital wallet service. The central hexagonal icon represents a modern vault or data block, instantly suggesting concepts like security, blockchain, and digital currency. The strategic gap in the hexagon with a plus sign (+) communicates growth, enhancement, or adding value (Pro), while the solid blue background is associated with trust and stability. The overall minimal and clean design is modern and easily scalable across digital platforms.",
    ]
  },
  mockup1: {
    imgs: [
      "Free Three Convex Falgs Mockup.png",
      "Mlo express van (1).jpg",
      "Porkplug 3 mockup 1.png",
      "Know about us poster mockup 1.png"
    ],
    texts: [
      "This mockup demonstrates how the design translates to real-world branding material.",
      "This mockup showcases the van branding in a realistic setting, highlighting visibility and design impact.",
      "This mockup illustrates the product packaging in a real-world context, emphasizing brand identity and shelf presence.",
      "This mockup presents the poster design in a real-world environment, showcasing its visual appeal and effectiveness."
    ]
  }
};

// Open Modal
function openPortfolioModal(itemKey) {
  const modal = document.getElementById("portfolioModal");
  const modalBody = document.getElementById("modalBody");

  modalBody.innerHTML = ""; // Clear old content

  portfolioData[itemKey].imgs.forEach((img, i) => {
    const block = document.createElement("div");
    block.classList.add("modal-body-item");

    block.innerHTML = `
      <img src="${img}" alt="Design Preview">
      <p>❝ ${portfolioData[itemKey].texts[i]} ❞</p>
    `;

    modalBody.appendChild(block);
  });

  modal.style.display = "flex";
}

// Close Modal
function closePortfolioModal() {
  document.getElementById("portfolioModal").style.display = "none";
}




// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Lightbox for portfolio
items.forEach(item => {
  item.addEventListener("click", () => {
    if (item.tagName === "IMG") {
      const lightbox = document.createElement("div");
      lightbox.classList.add("lightbox");
      lightbox.innerHTML = `<img src="${item.src}" alt="Expanded Image">`;
      document.body.appendChild(lightbox);
      lightbox.addEventListener("click", () => lightbox.remove());
    }
  });
});

// Lightbox styles (inserted dynamically)
const style = document.createElement("style");
style.innerHTML = `
  .lightbox {
    position: fixed;
    top:0; left:0;
    width:100%; height:100%;
    background: rgba(0,0,0,0.8);
    display:flex; align-items:center; justify-content:center;
    z-index:1000;
  }
  .lightbox img {
    max-width:90%;
    max-height:90%;
    border-radius:10px;
  }
`;
document.head.appendChild(style);
