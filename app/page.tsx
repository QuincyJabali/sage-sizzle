
"use client";

import { useState } from "react";

const dishes = [
  {
    name: "The Garden Bowl",
    category: "Lunch",
    description: "Seasonal greens, avocado, roasted vegetables, toasted seeds and a lemon herb dressing.",
    price: "KSh 1,250",
    tag: "Fresh favourite",
    image: "photo-1512621776951-a57141f2eefd",
  },
  {
    name: "Herb Butter Steak",
    category: "Dinner",
    description: "Grilled premium steak with garlic herb butter, roasted potatoes and seasonal greens.",
    price: "KSh 2,850",
    tag: "Chef's choice",
    image: "photo-1546833999-b9f581a1996d",
  },
  {
    name: "Creamy Tuscan Pasta",
    category: "Dinner",
    description: "Silky cream sauce, sun-dried tomatoes, parmesan and fresh basil.",
    price: "KSh 1,650",
    tag: "Guest favourite",
    image: "photo-1473093295043-cdd812d0e601",
  },
  {
    name: "Golden Pancake Stack",
    category: "Breakfast",
    description: "Fluffy buttermilk pancakes, fresh berries, honey and whipped cream.",
    price: "KSh 950",
    tag: "Weekend treat",
    image: "photo-1528207776546-365bb710ee93",
  },
  {
    name: "Citrus Salmon",
    category: "Dinner",
    description: "Pan-seared salmon with citrus glaze, herbed rice and crisp greens.",
    price: "KSh 2,200",
    tag: "House special",
    image: "photo-1467003909585-2f8a72700288",
  },
  {
    name: "Chocolate Indulgence",
    category: "Dessert",
    description: "Warm chocolate fondant with vanilla ice cream and berry compote.",
    price: "KSh 850",
    tag: "Something sweet",
    image: "photo-1606313564200-e75d5e30476c",
  },
];

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];

function Photo({
  id,
  className = "",
  label,
}: {
  id: string;
  className?: string;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`photo ${className}`}
      style={{
        backgroundImage: `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85)`,
      }}
    />
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const filteredDishes =
    activeCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory);

  
async function handleReservation(
  event: React.FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  if (isSubmitting) return;

  setIsSubmitting(true);
  setFormError("");

  // Open a blank tab immediately so the browser doesn't block
  // WhatsApp after the asynchronous database request.
  const whatsappWindow = window.open("about:blank", "_blank");

  const form = event.currentTarget;
  const formData = new FormData(form);

  const reservation = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    date: String(formData.get("date") || ""),
    time: String(formData.get("time") || ""),
    guests: Number(formData.get("guests")),
    message: String(formData.get("message") || "").trim(),
  };

  try {
    const response = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reservation),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "We couldn't submit your reservation."
      );
    }

    const whatsappMessage = [
      "Hello Sage & Sizzle!",
      "",
      "I'd like to request a table reservation.",
      "",
      `Name: ${reservation.name}`,
      `Email: ${reservation.email}`,
      `Phone: ${reservation.phone}`,
      `Date: ${reservation.date}`,
      `Time: ${reservation.time}`,
      `Guests: ${reservation.guests}`,
      `Special requests: ${reservation.message || "None"}`,
      "",
      "Please confirm availability. Thank you!",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/254799073812?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    setSubmitted(true);
    form.reset();

    if (whatsappWindow) {
      whatsappWindow.location.href = whatsappUrl;
    } else {
      window.location.href = whatsappUrl;
    }
  } catch (error) {
    if (whatsappWindow) {
      whatsappWindow.close();
    }

    setFormError(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );
  } finally {
    setIsSubmitting(false);
  }
}


  function closeMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <main>
      <div className="announcement">
        <span>GOOD FOOD. GOOD COMPANY. GREAT MOMENTS.</span>
        <a href="#reservations">Reserve your table ↗</a>
      </div>

      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">S.</span>
          <span className="brand-name">
            SAGE <span>&</span> SIZZLE
            <small>DINING & GOOD COMPANY</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        <nav className={mobileMenuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#story" onClick={closeMenu}>Our Story</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-reserve" href="#reservations" onClick={closeMenu}>
            Book a Table <span>↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="eyebrow light">
            <span className="eyebrow-line" />
            A LITTLE TASTE OF SOMETHING SPECIAL
          </div>
          <h1>
            Made with care.
            <br />
            <em>Served with soul.</em>
          </h1>
          <p>
            Thoughtful ingredients, beautiful flavours and moments worth
            slowing down for. Welcome to your new favourite table.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="button button-primary">
              Explore our menu <span>↗</span>
            </a>
            <a href="#story" className="button button-outline">
              Discover our story
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>NAIROBI, KENYA</span>
          <span>FRESH INGREDIENTS · THOUGHTFUL DINING</span>
          <a href="#story">SCROLL TO DISCOVER ↓</a>
        </div>
        <div className="hero-stamp">
          <span>GOOD</span>
          <span>FOOD</span>
          <span>GOOD</span>
          <span>MOOD</span>
          <b>✳</b>
        </div>
      </section>

      <section className="intro-section section-pad" id="story">
        <div className="intro-grid">
          <div className="intro-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              MORE THAN JUST A MEAL
            </div>
            <h2>
              A place to
              <br />
              <em>feel at home.</em>
            </h2>
            <p>
              At Sage & Sizzle, we believe the best memories are made around
              a table. We bring together fresh ingredients, honest cooking
              and a welcoming atmosphere to make every visit feel special.
            </p>
            <p>
              Whether it&apos;s a slow morning, a long lunch or an evening
              worth celebrating, there&apos;s always a seat waiting for you.
            </p>
            <a href="#experience" className="text-link">
              Get to know us <span>↗</span>
            </a>
          </div>
          <div className="intro-visual">
            <Photo
              id="photo-1414235077428-338989a2e8c0"
              className="intro-photo"
              label="Elegant restaurant dining table"
            />
            <div className="intro-note">
              <span>OUR PHILOSOPHY</span>
              <p>Simple ingredients. Beautifully brought together.</p>
              <b>✳</b>
            </div>
            <div className="intro-number">01 / 03</div>
          </div>
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="section-heading">
          <div>
            <div className="eyebrow light">
              <span className="eyebrow-line" />
              SOMETHING FOR EVERY CRAVING
            </div>
            <h2>
              Good things
              <br />
              <em>on the table.</em>
            </h2>
          </div>
          <p>
            Carefully chosen ingredients, made fresh and served just the
            way they should be. Take a look at what&apos;s cooking.
          </p>
        </div>

        <div className="menu-filters" aria-label="Filter menu">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? "filter active" : "filter"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="dish-grid">
          {filteredDishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-image-wrap">
                <Photo
                  id={dish.image}
                  className="dish-image"
                  label={dish.name}
                />
                <span className="dish-tag">{dish.tag}</span>
              </div>
              <div className="dish-info">
                <div>
                  <span className="dish-category">{dish.category}</span>
                  <h3>{dish.name}</h3>
                </div>
                <span className="dish-price">{dish.price}</span>
              </div>
              <p className="dish-description">{dish.description}</p>
            </article>
          ))}
        </div>

        <div className="menu-bottom">
          <span>FRESHLY PREPARED · MADE WITH LOVE</span>
          <a href="#reservations" className="button button-light">
            Join us for a meal <span>↗</span>
          </a>
        </div>
      </section>

      <section className="quote-section" id="experience">
        <Photo
          id="photo-1414235077428-338989a2e8c0"
          className="quote-image"
          label="Warm restaurant interior"
        />
        <div className="quote-overlay" />
        <div className="quote-content">
          <span className="quote-mark">“</span>
          <h2>
            The secret ingredient
            <br />
            is always <em>togetherness.</em>
          </h2>
          <p>Come hungry. Leave happy. Come back soon.</p>
          <a href="#reservations" className="button button-primary">
            Make a reservation <span>↗</span>
          </a>
        </div>
      </section>

      <section className="reservation-section section-pad" id="reservations">
        <div className="reservation-grid">
          <div className="reservation-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              YOUR TABLE IS WAITING
            </div>
            <h2>
              Let&apos;s make
              <br />
              <em>it a date.</em>
            </h2>
            <p>
              Planning a catch-up, a celebration or simply a lovely meal?
              Tell us when you&apos;re coming and we&apos;ll help make it special.
            </p>
            <div className="reservation-detail">
              <span>✳</span>
              <div>
                <b>Opening hours</b>
                <p>Monday – Sunday · 8:00 AM – 10:00 PM</p>
              </div>
            </div>
            <div className="reservation-detail">
              <span>✳</span>
              <div>
                <b>Find us</b>
                <p>Westlands, Nairobi, Kenya</p>
              </div>
            </div>
          </div>

          <div className="reservation-form-wrap">
            {submitted ? (
              <div className="success-message" role="status">
                <span className="success-icon">✓</span>
                <h3>Lovely choice!</h3>
                <p>
                  Your demo reservation request has been received. In a live
                  restaurant website, this is where the booking system would
                  send your request to the restaurant.
                </p>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => setSubmitted(false)}
                >
                  Make another request
                </button>
              </div>
            ) : (
              <>
                <span className="form-kicker">BOOK YOUR EXPERIENCE</span>
                <h3>Reserve a table</h3>
                <p className="form-intro">
                  Fill in your details and we&apos;ll take it from there.
                </p>
                <form onSubmit={handleReservation}>
                  <div className="form-row">
                    <label>
                      Your name
                      <input
                        type="text"
                        name="name"
                        placeholder="Full name"
                        required
                      />
                    </label>
                    <label>
                      Email address
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        required
                      />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      Date
                      <input type="date" name="date" required />
                    </label>
                    <label>
                      Time
                      <select name="time" defaultValue="" required>
                        <option value="" disabled>Select a time</option>
                        <option>08:00 AM</option>
                        <option>10:00 AM</option>
                        <option>12:00 PM</option>
                        <option>02:00 PM</option>
                        <option>04:00 PM</option>
                        <option>06:00 PM</option>
                        <option>08:00 PM</option>
                      </select>
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      Guests
                      <select name="guests" defaultValue="2">
                        <option value="1">1 guest</option>
                        <option value="2">2 guests</option>
                        <option value="3">3 guests</option>
                        <option value="4">4 guests</option>
                        <option value="5">5 guests</option>
                        <option value="6">6 guests</option>
                        <option value="7">7 guests</option>
                        <option value="8">8 guests</option>
                      </select>
                    </label>
                    <label>
                      Phone number
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+254 7XX XXX XXX"
                        required
                      />
                    </label>
                  </div>
                  <label>
                    Special requests <span className="optional">(optional)</span>
                    <textarea
                      name="message"
                      placeholder="Anything we should know?"
                      rows={3}
                    />
                  </label>
                  <button
  type="submit"
  className="button button-primary submit-button"
  disabled={isSubmitting}
>
  {isSubmitting ? "Submitting..." : "Request a reservation"}
  {!isSubmitting && <span>↗</span>}
</button>
                  {formError && (
  <p className="form-disclaimer" role="alert">
    {formError}
  </p>
)}

<p className="form-disclaimer">
  Your request will be sent to our restaurant for confirmation.
  Your table is not confirmed until we respond.Your reservation request has been saved! WhatsApp should
  now open with your booking details. Please send the message
  so our team can confirm your table.
</p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="contact-strip" id="contact">
        <div>
          <span className="eyebrow light">GOOD FOOD IS BETTER SHARED</span>
          <h2>We&apos;ll save you a seat.</h2>
        </div>
        <a href="mailto:hello@sageandsizzle.example" className="button button-light">
          Get in touch <span>↗</span>
        </a>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a href="#home" className="brand footer-brand">
            <span className="brand-mark">S.</span>
            <span className="brand-name">
              SAGE <span>&</span> SIZZLE
              <small>DINING & GOOD COMPANY</small>
            </span>
          </a>
          <p>Thoughtful food. Meaningful moments. Always a warm welcome.</p>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SAGE & SIZZLE. CONCEPT WEBSITE.</span>
          <span>MADE WITH CARE IN NAIROBI, KENYA.</span>
          <span>GOOD FOOD. GOOD COMPANY. ✳</span>
        </div>
      </footer>
    </main>
  );
}
