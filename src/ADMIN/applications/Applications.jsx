import { useNavigate } from "react-router-dom";
import styles from "./applications.module.scss";
import NavBar from "../_components/navBar/NavBar";
function Applications() {
  const navigate = useNavigate();
  return (
    <div className={styles.parent_wrapper}>
      <NavBar pageHeader={"Applications"} />
      <div className={styles.wrapper}>
        <section>
          <div>
            <strong>Umar Kareem</strong>
            <p>Amount: &pound;2,000</p>
          </div>
          <button onClick={() => navigate("/application")}>View</button>
        </section>
        <section>
          <div>
            <strong>Lukman Joke</strong>
            <p>Amount: &pound;1,000</p>
          </div>
          <button onClick={() => navigate("/application")}>View</button>
        </section>
        <section>
          <div>
            <strong>Abdullahi Fatai</strong>
            <p>Amount: &pound;500</p>
          </div>
          <button onClick={() => navigate("/application")}>View</button>
        </section>
        <section>
          <div>
            <strong>Agboola Taiwo</strong>
            <p>Amount: &pound;2,000</p>
          </div>
          <button onClick={() => navigate("/application")}>View</button>
        </section>
      </div>
    </div>
  );
}

export default Applications;
