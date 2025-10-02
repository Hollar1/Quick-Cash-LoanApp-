import styles from "../button/button.module.scss";

function Button({ children, onClick, type }) {
  return (
    <div className={styles.wrapper}>
      <button onClick={onClick} type={type}>
        {children}
      </button>
    </div>
  );
}

export default Button;
