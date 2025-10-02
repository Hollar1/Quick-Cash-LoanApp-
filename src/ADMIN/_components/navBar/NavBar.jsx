import { useNavigate } from "react-router-dom";
import styles from "./navBar.module.scss";
import { FaArrowLeft } from "react-icons/fa";
function NavBar({ icon, pageHeader, message }) {
  const navigate = useNavigate();
  const goBack = () => {
    if (window.history.length >= 1) {
      navigate(-1);
    }
  };
  return (
    <div className={styles.parent_wrapper}>
      <nav>
        <div onClick={goBack}>
          <FaArrowLeft />
        </div>

        <h3>{pageHeader}</h3>

        <button>
          {icon}
          <span>{message}</span>
        </button>
      </nav>
    </div>
  );
}

export default NavBar;
