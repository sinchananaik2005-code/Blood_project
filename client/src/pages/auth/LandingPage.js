import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTint,
  FaPhoneAlt,
  FaInfoCircle,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";

const LandingPage = () => {
  const navigate = useNavigate();

  // CHECK USER LOGIN
  const isLoggedIn = localStorage.getItem("token");

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
    alert("Logout Successful");
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <div style={styles.logoContainer}>
          <FaTint style={styles.logoIcon} />
          <h2 style={styles.logoText}>Blood Bank</h2>
        </div>

        {/* BUTTONS */}
        <div>
          {isLoggedIn ? (
            // SHOW ONLY LOGOUT AFTER LOGIN
            <button style={styles.registerBtn} onClick={handleLogout}>
              Logout
            </button>
          ) : (
            // SHOW LOGIN + REGISTER BEFORE LOGIN
            <>
              <button
                style={styles.loginBtn}
                onClick={() => navigate("/login")}
              >
                <FaSignInAlt style={{ marginRight: "5px" }} />
                Login
              </button>

              <button
                style={styles.registerBtn}
                onClick={() => navigate("/register")}
              >
                <FaUserPlus style={{ marginRight: "5px" }} />
                Register
              </button>
            </>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <div style={styles.heroSection}>
        <FaTint style={styles.mainIcon} />

        <h1 style={styles.title}>Blood Bank Management System</h1>

        <p style={styles.subtitle}>
          Save lives by managing blood donations efficiently
        </p>
      </div>

      {/* About Us */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <FaInfoCircle /> About Us
        </h2>

        <p style={styles.sectionText}>
          Our Blood Bank Management System helps hospitals and donors
          efficiently manage blood donations, inventory, and requests. We aim to
          save lives by connecting donors with patients quickly and safely.
        </p>
      </div>

      {/* Contact Us */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <FaPhoneAlt /> Contact Us
        </h2>

        <p style={styles.sectionText}>
          📍 Bangalore, India
          <br />
          📞 +91 9876543210
          <br />
          📧 bloodbank@gmail.com
        </p>
      </div>

      {/* Footer */}
      <div style={styles.footer}>© 2026 Blood Bank Management System ❤️</div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #832bff, #ff416c)",
    fontFamily: "Arial, sans-serif",
    color: "#fff",
  },

  /* NAVBAR */
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 50px",
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  logoIcon: {
    fontSize: "35px",
    color: "#fff",
  },

  logoText: {
    margin: 0,
    fontSize: "30px",
    fontWeight: "bold",
    color: "#fff",
  },

  loginBtn: {
    marginRight: "10px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#fff",
    color: "#832bff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  registerBtn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#fff",
    color: "#ff416c",
    fontWeight: "bold",
    cursor: "pointer",
  },

  /* HERO SECTION */
  heroSection: {
    height: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
  },

  mainIcon: {
    fontSize: "90px",
    marginBottom: "20px",
    color: "#fff",
  },

  title: {
    fontSize: "60px",
    fontWeight: "bold",
    marginBottom: "20px",
  },

  subtitle: {
    fontSize: "24px",
    maxWidth: "700px",
    marginBottom: "30px",
  },

  /* SECTIONS */
  section: {
    width: "80%",
    margin: "30px auto",
    padding: "35px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },

  sectionTitle: {
    fontSize: "32px",
    marginBottom: "20px",
  },

  sectionText: {
    fontSize: "20px",
    lineHeight: "1.8",
  },

  /* FOOTER */
  footer: {
    textAlign: "center",
    padding: "20px",
    marginTop: "40px",
    background: "rgba(0,0,0,0.2)",
    fontSize: "18px",
  },
};

export default LandingPage;
