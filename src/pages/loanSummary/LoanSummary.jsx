import TopBar from "../../components/topBar/TopBar";
import styles from "../loanSummary/loanSummary.module.scss";
import Button from "../../components/button/Button";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
function LoanSummary() {
  const navigate = useNavigate();

  const [loanInfo, setLoanInfo] = useState({});

  const getLoanInfo = JSON.parse(localStorage.getItem("loanInformation"));

  return (
    <div className={styles.parent_wrapper}>
      <TopBar pageName={"Loan Summary"} />
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <h3>Loan Details</h3>

          <main>
            <div>
              <p>Loan Amount</p>
              <strong>
                {Number(getLoanInfo.amount).toLocaleString("en-GB", {
                  style: "currency",
                  currency: "GBP",
                  maximumFractionDigits: 0,
                })}
              </strong>
            </div>
            <hr />
            <div>
              <p>Monthly Interest</p>
              <strong>10%</strong>
            </div>
            <hr />
            <div>
              <p>Monthly Payment</p>
              <strong>&pound;200</strong>
            </div>
          </main>
        </section>
        <section className={styles.sec_02}>
          <Button
            children={"Proceed"}
            onClick={() => navigate("/guarantors")}
          />
        </section>
        <section className={styles.sec_03}>
          <Button children={"Cancel"} onClick={() => navigate("/")} />
        </section>
      </div>
    </div>
  );
}

export default LoanSummary;



