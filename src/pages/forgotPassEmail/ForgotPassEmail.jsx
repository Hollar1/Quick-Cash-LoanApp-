import styles from "../forgotPassEmail/forgotPassEmail.module.scss";
import TopBar from "../../components/topBar/TopBar";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { useNavigate } from "react-router-dom";
function ForgotPassEmail() {
  const navigate = useNavigate();
  return (
    <div className={styles.parent_wrapper}>
      <TopBar pageName={"Forgot Password"} />
      <div className={styles.wrapper}>
        <header>
          <h3>Forgot Password?</h3>
          <p>No Worries, we'll send you reset instructions.</p>
        </header>

        <section className={styles.sec_01}>
          <div>
            <Input
              label_text={"Email Address"}
              placeholder={"Enter your email"}
            />
          </div>
          <div>
            <Button
              children={"Request OTP"}
              onClick={() => navigate("/create-new-pass")}
            />
          </div>
        </section>

        <section></section>
      </div>
    </div>
  );
}

export default ForgotPassEmail;
