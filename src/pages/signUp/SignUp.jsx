import Input from "../../components/input/Input";
import TopBar from "../../components/topBar/TopBar";
import styles from "../signUp/signUp.module.scss";
import Button from "../../components/button/Button";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SignUp() {
  const navigate = useNavigate();
  const [showPassword, setShopPassword] = useState(false);
  return (
    <div className={styles.parent_wrapper}>
      <TopBar goBack={""} pageName={"Sign Up"} />
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <div>
            <Input label_text={"First Name"} />
          </div>
          <div>
            <Input label_text={"Last Name"} />
          </div>
          <div>
            <Input label_text={"Other Name"} />
          </div>
          <div>
            <Input label_text={"Gender"} />
          </div>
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
            <Button children={"Sign Up"} />
          </div>
          <div>
            Already have an account ?{" "}
            <button onClick={() => navigate("/login")}>Login</button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SignUp;
