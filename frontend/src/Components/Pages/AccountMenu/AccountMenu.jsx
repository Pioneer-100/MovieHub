import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from "react";
import accountIcon from "../../Assets/images/acc.png"; 
import './AccountMenu.css'

const AccountMenu = () => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate= useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () =>
      document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div className="account-wrapper" ref={wrapperRef}>
      <button
        className="account-icon"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <img src={accountIcon} alt="Account" />
      </button>

      {open && (
        <div className="account-dropdown">
          <button >Profile</button>
          <button>Settings</button>
          <button onClick={() => navigate('/')}>Logout</button>
        </div>
      )}
    </div>
  );
};

export default AccountMenu;
