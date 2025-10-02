import { useLocation, useNavigate } from "react-router-dom";
import styles from "../topBar/topBar.module.scss";
import { FaArrowLeft } from "react-icons/fa";
import { useState } from "react";
import { FaRegWindowClose } from "react-icons/fa";
import { RiMenuFill } from "react-icons/ri";
function TopBar({
  pageName,
  menu_icon,
  user_icon,
  user_icon_isClick,
  menu_icon_isClick,
}) {
  const navigate = useNavigate();
  const handleGoBack = () => {
    if (window.history.length >= 1) {
      navigate(-1);
    }
  };

  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className={styles.wrapper}>
      <nav>
        <div onClick={handleGoBack}>
          <FaArrowLeft fontSize={25} />
        </div>
        <h3>{pageName}</h3>
        <aside>
          <button onClick={user_icon_isClick}>{user_icon}</button>
          <button onClick={() => setShowMenu(!showMenu)}>
            {showMenu ? (
              <FaRegWindowClose fontSize={28} color="brown" />
            ) : (
              <RiMenuFill fontSize={28} />
            )}
          </button>
        </aside>
      </nav>
      {showMenu && (
        <section className={styles.sec_01}>
          <button>Apply</button>
          <button>About</button>
          <button>Terms</button>
          <button>Policy</button>
          <button onClick={() => navigate("/home-page")}>Admin</button>
        </section>
      )}
    </div>
  );
}

export default TopBar;
