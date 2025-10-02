import styles from "../input/input.module.scss";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Input = ({
  label_text,
  placeholder,
  type,
  value,
  onChange,
  name,
  inputMode,
  icon,
  style_input,
  style_input_div,
  onBlur,
  onFocus,
  autoComplete = "new-input",
  ...rest
}) => {
  return (
    <div className={styles.parent_wrapper}>
      <label htmlFor="">{label_text}</label>
      <div className={style_input_div}>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
          inputMode={inputMode}
          className={style_input}
          onBlur={onBlur}
          onFocus={onFocus}
          autoComplete={autoComplete}
          {...rest}
        />
        {icon}
      </div>
    </div>
  );
};

export default Input;
