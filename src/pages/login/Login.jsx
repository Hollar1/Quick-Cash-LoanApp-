import Input from "../../components/input/Input";
import TopBar from "../../components/topBar/TopBar";
import styles from "../login/login.module.scss";
import Button from "../../components/button/Button";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Collateral from "../collateral/Collateral";
function Login() {
  const navigate = useNavigate();
  const [showPassword, setShopPassword] = useState(false);
  return (
    <div className={styles.parent_wrapper}>
      <TopBar goBack={""} pageName={"Sign In"} />
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <div>
            <Input label_text={"Email"} />
          </div>

          <div>
            <Input
              label_text={"Password"}
              type={showPassword ? "text" : "password"}
              icon={
                showPassword ? (
                  <FaRegEye
                    size={22}
                    onClick={() => setShopPassword(!showPassword)}
                  />
                ) : (
                  <FaRegEyeSlash
                    size={22}
                    onClick={() => setShopPassword(!showPassword)}
                  />
                )
              }
            />
          </div>
          <div>
            <button onClick={() => navigate("/forgot-pass-email")}>
              Forgot Password?
            </button>
          </div>
          <div>
            <Button children={"Sign In"} onClick={()=>navigate("/profile")}/>
          </div>
          <div>
            Don't have an account ?{" "}
            <button onClick={() => navigate("/sign-up")}>Sign Up</button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
