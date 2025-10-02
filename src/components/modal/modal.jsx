import styles from "../../components/modal/modal.module.scss";

export const Success = () => {
  return (
    <div className={styles.parent_wrapper}>
      <div className={styles.wrapper}>
        <h3>Application Successfully Submitted</h3>
        <p>Your application has been received and is now being reviewed.</p>
        <p>Keep an eye on your registered email address for updates.</p>
      </div>
    </div>
  );
};

export const Failed = ({ header, body }) => {
  return (
    <div className={styles.failedModal_wrapper}>
      <div>
        <h3>{header}</h3>
        <p>{body}</p>
      </div>
    </div>
  );
};
