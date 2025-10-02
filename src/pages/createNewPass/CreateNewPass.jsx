import styles from "../forgotPassEmail/forgotPassEmail.module.scss";
import TopBar from "../../components/topBar/TopBar";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
function CreateNewPass() {
  const [showPassword, setShopPassword] = useState(false);
  return (
    <div className={styles.parent_wrapper}>
      <TopBar pageName={"New Password"} />
      <div className={styles.wrapper}>
        <header>
          <h3>Create New Password?</h3>
          <p>Your new password must be at least 8 characters long.</p>
        </header>

        <section className={styles.sec_01}>
          <div>
            <Input
              label_text={"Email Address"}
              placeholder={"Enter your email"}
            />
          </div>
          <div>
            <Input
              label_text={"New Password"}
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
            <Input
              label_text={"Confirm Password"}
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
            <Button
              children={"Create New Password"}
              onClick={() => navigate("/create-new-pass")}
            />
          </div>
        </section>

        <section></section>
      </div>
    </div>
  );
}

export default CreateNewPass;
