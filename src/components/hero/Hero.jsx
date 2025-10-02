import { useNavigate } from "react-router-dom";
import Button from "../button/Button";
import styles from "../hero/hero.module.scss";

function Hero() {
  const navigate = useNavigate();
  return (
    <div className={styles.parent_wrapper}>
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <h1>Borrow &#36;200 to &#36;2,000 Instantly</h1>
          <p>Get quick, private loan with flexible terms and no hidden fees.</p>
          <div>
            <Button
              children={"Apply Now"}
              onClick={() => navigate("/collateral")}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

export default Hero;
