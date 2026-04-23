import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    setDoctors([
      {
        id: 1,
        name: "Dr. Anjali Mehta",
        specialization: "Cardiologist",
        rating: 4.7,
        experience: "12 years experience",
        fee: 800,
        location: "Delhi",
        hospital: "Apollo Hospital",
        education: "MBBS, MD (Cardiology) - AIIMS Delhi",
        image: "/images/doc1.jpg"
      },
      {
        id: 2,
        name: "Dr. Rahul Sharma",
        specialization: "Dermatologist",
        rating: 4.4,
        experience: "8 years experience",
        fee: 500,
        location: "Mumbai",
        hospital: "Fortis Hospital",
        education: "MBBS, MD (Dermatology) - KEM Mumbai",
        image: "/images/doc2.jpg"
      },
      {
        id: 3,
        name: "Dr. Priya Kapoor",
        specialization: "Neurologist",
        rating: 4.9,
        experience: "15 years experience",
        fee: 900,
        location: "Bangalore",
        hospital: "Manipal Hospital",
        education: "MBBS, DM (Neurology) - Manipal University",
        image: "/images/doc3.jpg"
      },
      {
        id: 4,
        name: "Dr. Arjun Singh",
        specialization: "Orthopedic",
        rating: 4.3,
        experience: "6 years experience",
        fee: 400,
        location: "Dehradun",
        hospital: "Max Hospital",
        education: "MBBS, MS (Orthopedics) - PGI Chandigarh",
        image: "/images/doc4.jpg"
      }
    ]);
  }, []);

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { number: "2,500+", label: "Patients Served" },
    { number: "4", label: "Verified Doctors" },
    { number: "4", label: "Specializations" },
    { number: "24/7", label: "Support Available" },
  ];

  const specialties = [
    { icon: "❤️", name: "Cardiology", desc: "Heart health & cardiovascular care" },
    { icon: "🧠", name: "Neurology", desc: "Brain & nervous system disorders" },
    { icon: "🦷", name: "Dermatology", desc: "Skin care & laser treatments" },
    { icon: "🦴", name: "Orthopedic", desc: "Bone, joint & sports injuries" },
  ];

  return (
    <div className="home-container">

      {/* ===== HERO SECTION ===== */}
      <div className="hero-section">
        <div className="hero-left">
          {user && (
            <div className="hero-welcome">
              👋 Welcome back, <strong>{user.name}</strong>!
            </div>
          )}
          <h1 className="hero-title">
            Simplify Your <span className="hero-highlight">Health</span> & Wellbeing
          </h1>
          <p className="hero-subtitle">
            Connect with India's top specialists. Book appointments instantly, get expert care from verified doctors.
          </p>
          <div className="hero-buttons">
            <a href="#doctors">
              <button className="button-primary hero-btn">🔍 Find a Doctor</button>
            </a>
            <a href="#specialties">
              <button className="button-outline hero-btn">How It Works</button>
            </a>
          </div>

          {/* Stats Row */}
          <div className="hero-stats">
            {stats.map((stat, i) => (
              <div key={i} className="hero-stat">
                <p className="hero-stat-number">{stat.number}</p>
                <p className="hero-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-image-card">
            <img src="/images/doc1.jpg" alt="Doctor" className="hero-img" />
            <div className="hero-float-card">
              <span>✅</span>
              <div>
                <p className="float-title">Verified Experts</p>
                <p className="float-sub">Background checked doctors</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== SPECIALTIES SECTION ===== */}
      <div className="specialties-section" id="specialties">
        <p className="section-tag">SPECIALTIES</p>
        <h2 className="section-title">Find Your Specialist</h2>
        <p className="section-subtitle">Precision care tailored to your unique needs</p>
        <div className="specialties-grid">
          {specialties.map((spec, i) => (
            <div key={i} className="specialty-card">
              <span className="specialty-icon">{spec.icon}</span>
              <h3 className="specialty-name">{spec.name}</h3>
              <p className="specialty-desc">{spec.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== DOCTORS SECTION ===== */}
      <div className="doctors-section" id="doctors">
        <p className="section-tag">OUR SPECIALISTS</p>
        <h2 className="section-title">Meet Our Expert Doctors</h2>
        <p className="section-subtitle">Highly experienced specialists committed to your health journey</p>

        {/* Search */}
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name or specialty..."
            className="search-box"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="doctors-grid">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-top">
                  <img src={doctor.image} alt={doctor.name} />
                  <span className="badge">Available Today</span>
                </div>
                <h3 className="doctor-name">
                  {doctor.name} <span className="verified">✔</span>
                </h3>
                <p className="specialization">{doctor.specialization}</p>
                <p className="hospital">🏥 {doctor.hospital}</p>
                <div className="doctor-row">
                  <span>⭐ {doctor.rating} Rating</span>
                  <span>📍 {doctor.location}</span>
                </div>
                <div className="doctor-buttons">
                  <Link to={`/doctor/${doctor.id}`}>
                    <button className="button-primary">View Profile</button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>No doctors match your search.</p>
          )}
        </div>
      </div>

      {/* ===== FEATURES SECTION ===== */}
      <div className="features-section">
        {[
          { icon: "🔍", title: "Find Your Doctor", desc: "Search by specialty, condition or name to find the right doctor" },
          { icon: "🕐", title: "24/7 Availability", desc: "Healthcare support whenever you need it, day or night" },
          { icon: "🔒", title: "Secure & Private", desc: "Your medical data and personal history are always protected" },
          { icon: "📱", title: "Easy & Accessible", desc: "Book a time and consult in just a few simple clicks" },
        ].map((feature, i) => (
          <div key={i} className="feature-card">
            <span className="feature-icon">{feature.icon}</span>
            <h4 className="feature-title">{feature.title}</h4>
            <p className="feature-desc">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-logo">🏥 HealthCare App</h3>
            <p className="footer-about">Your trusted platform for connecting with verified healthcare specialists across India.</p>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Navigate</h4>
            <ul className="footer-links">
              <li><a href="#doctors">Find Doctors</a></li>
              <li><a href="#specialties">Specialties</a></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Sign Up</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Specialties</h4>
            <ul className="footer-links">
              <li>Cardiology</li>
              <li>Neurology</li>
              <li>Dermatology</li>
              <li>Orthopedic</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li>📧 health@app.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 New Delhi, India</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 HealthCare App. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Home;