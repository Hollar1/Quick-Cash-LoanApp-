import styles from "../application/application.module.scss";
import NavBar from "../_components/navBar/NavBar";
import male_icon from "../../assets/images/male_icon.webp";
import female_icon from "../../assets/images/female_icon.webp";
import { MdOutlineEmail } from "react-icons/md";
import { MdPhoneIphone, MdOutlineLocationOn } from "react-icons/md";
function Application() {
  return (
    <div className={styles.parent_wrapper}>
      <NavBar pageHeader={"Applicant"} />
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <img src={female_icon} alt="" />

          <strong>Umar Kareem</strong>
        </section>

        <section className={styles.sec_02}>
          <div>
            {" "}
            <MdOutlineEmail size={22} />
            ayenihola@yahoo.com
          </div>
          <div>
            <MdPhoneIphone size={22} />
            +447067278776234277
          </div>
          <div>
            <MdOutlineLocationOn size={22} />
            85 North Road, Clowne, Chesterfield, S434PQ
          </div>
        </section>
        <hr />
        <section className={styles.sec_03}>
          <h3>Loan Amount</h3>
          <strong>&pound;2,000</strong>
        </section>
        <hr />





        
        <section className={styles.sec_04}>
          <h3>Passport Details</h3>

          <article>
            <h4>Borrower's Passport</h4>
            <div>
              Number
              <p>P1234567</p>
            </div>

            <div>
              Expiry Date <p>12-30-2037</p>
            </div>
          </article>

          <article>
            <h4>Guarantor 1 Passport</h4>
            <div>
              Name <p>Umar Kareerm</p>
            </div>
            <div>
              Number
              <p>P1234567</p>
            </div>

            <div>
              Expiry Date <p>12-30-2037</p>
            </div>
          </article>

          <article>
            <h4>Guarantor 2 Passport</h4>
            <div>
              Name <p>Umar Kareerm</p>
            </div>
            <div>
              Number
              <p>P1234567</p>
            </div>

            <div>
              Expiry Date <p>12-30-2037</p>
            </div>
          </article>

          <article>
            <h4>Guarantor 3 Passport</h4>

            <div>
              Name <p>Umar Kareerm</p>
            </div>
            <div>
              Number
              <p>P1234567</p>
            </div>

            <div>
              Expiry Date <p>12-30-2037</p>
            </div>
          </article>
        </section>

        <hr />
        <section className={styles.sec_05}>
          <button>Approve</button>
          <button>Decline</button>
        </section>
      </div>
    </div>
  );
}

export default Application;
