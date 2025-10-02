import { useNavigate } from "react-router-dom";
import Button from "../../components/button/Button";
import TopBar from "../../components/topBar/TopBar";
import styles from "../collateral/collateral.module.scss";
import { FaPassport } from "react-icons/fa6";
function Collateral() {
    const navigate = useNavigate()
  return (
    <div className={styles.parent_wrapper}>
      <TopBar pageName={"Collateral"} />
      <div className={styles.wrapper}>
        <header>
          <h3>Passport-Based Security</h3>
          <p>
            To secure your loan, we require passports as collateral. The number
            of passports needed depends on the loan amount:
          </p>
        </header>

        <section className={styles.sec_01}>
          <article>
            <FaPassport color="green" size={25} />

            <div>
              <strong>&#36;200 - &#36;1,000</strong>
              <p>Requires 2 passports</p>
            </div>
          </article>
          <article>
            <FaPassport color="green" size={25} />

            <div>
              <strong>&#36;1,001 - &#36;2,000</strong>
              <p>Requires 3 passports</p>
            </div>
          </article>
       
        </section>

        <section className={styles.sec_02}>
          <h3>Important Notes</h3>

          <ul>
            <li>
              {/* Passports must be 1 year valid and belong to individuals who are willing
              to act as guarantors for the loan. */}
              At least one of the passports must belong to the loan applicant,
              while the remaining passports must belong to individuals acting as
              guarantors. All passports must be valid for at least one year.
            </li>
            <li>
              We will securely hold the passports until the loan is fully
              repaid.
            </li>
            <li>You will receive a receipt for the passports provided.</li>
            <li>
              Loan approval is subject to verification of the passports and
              guarantor details.
            </li>
          </ul>
        </section>

        <section className={styles.sec_03}>
          <h3>Why Passport Collateral?</h3>
          <p>
            Using passports as collateral ensures a higher level of commitment
            from borrowers, helps us verify identities quickly, and allows us to
            offer faster loan processing and support.
          </p>
        </section>

        <section className={styles.sec_04}>
          <Button children={"I Understand, Proceed"} onClick={()=>navigate("/loan-form")}/>
        </section>
      </div>
    </div>
  );
}

export default Collateral;
