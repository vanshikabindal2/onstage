
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const LoginPopup = ({ onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Check if the user is already on an authentication page
  const authPages = ["/login", "/signup", "/verify-otp"];

  const isAuthPage = authPages.includes(
    location.pathname.toLowerCase()
  );

  // Prevent background scrolling while popup is open
  useEffect(() => {
    if (isAuthPage) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isAuthPage]);

  // Don't show popup on login and signup pages
  if (isAuthPage) return null;

  // Show greeting according to current time
  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning!";
    if (hour < 17) return "Good Afternoon!";
    if (hour < 21) return "Good Evening!";

    return "Good Night!";
  };

  // Navigate to login page
  const handleLogin = () => {
    onClose?.();
    navigate("/login");
  };

  // Navigate to signup page
  const handleSignup = () => {
    onClose?.();
    navigate("/signup");
  };

  return (
    <div
      className="login-popup"
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className="popup-card"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close popup */}
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close login popup"
        >
          ×
        </button>

        {/* Popup banner image */}
        <div className="popup-image">
          <img
            src="https://pub-8fb728ccc32b4c72a6f05fff3cf3d811.r2.dev/login%20finl%202.jpg"
            alt="Welcome to Onstage"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Popup content */}
        <div className="popup-content">
          <div className="popup-inner">

            {/* Website logo */}
            <img
              src="https://www.onstageindia.in/assets/logo--YQ-9eqE.png"
              alt="Onstage logo"
              className="popup-logo"
              loading="eager"
              decoding="async"
            />

            <h2>{getGreeting()}</h2>

            <p className="popup-description">
              Login to access your cart, wishlist
              <br />
              & exclusive deals
            </p>

            {/* Login button */}
            <button
              type="button"
              className="login-btn"
              onClick={handleLogin}
            >
              Login
            </button>

            {/* Signup button */}
            <button
              type="button"
              className="signup-btn"
              onClick={handleSignup}
            >
              Sign Up
            </button>

            <p className="popup-footer">
              Welcome to the Onstage family
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
