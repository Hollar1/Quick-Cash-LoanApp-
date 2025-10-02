import styles from "../profile/profile.module.scss";
import TopBar from "../../components/topBar/TopBar";
import male_icon from "../../assets/images/male_icon.webp";
import female_icon from "../../assets/images/female_icon.webp";
import Button from "../../components/button/Button";
import { FaPassport } from "react-icons/fa";
import {
  MdOutlineEmail,
  MdOutlineHome,
  MdOutlineLocalPhone,
} from "react-icons/md";
import { useState } from "react";

function Profile() {
  const [loanActive, setLoanActive] = useState(false);
  return (
    <div className={styles.parent_wrapper}>
      <TopBar pageName={"Profile"} />
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <img src={male_icon} alt="" />

          <div>
            <strong>Umar Abdulkareem</strong>
            <aside>
              <button onClick={() => setLoanActive(!loanActive)}>
                <span className={styles.inactive}>Inactive</span>
                <span className={styles.active}>Active</span>

                <article
                  className={loanActive ? styles.activeLoan : null}
                ></article>
              </button>
            </aside>
          </div>
        </section>

        <section className={styles.sec_02}>
          <h3>Personal Information</h3>
          <article>
            <div>
              <MdOutlineEmail size={22} />
              ayenihola@yahoo.com
            </div>
            <hr />
            <div>
              <MdOutlineLocalPhone size={22} />
              +2347067276727
            </div>
            <hr />
            <div>
              <MdOutlineHome size={30} />
              85 North Road Clown, Chesterfield, S434PQ gg
            </div>
          </article>
        </section>

        <section className={styles.sec_03}>
          <h3>Loan Details</h3>

          <article>
            <div>
              <p>Original Amount</p>
              <strong>&#36;1,000</strong>
            </div>
            <div>
              <p>Outstanding Amount</p>
              <strong>&#36;1,100</strong>
            </div>
            <div>
              <p>Monthly Interest</p>
              <strong>&#36;100</strong>
            </div>
          </article>
        </section>
        <section className={styles.sec_04}>
          <article>
            <h3>Next Payment</h3>
            <div>
              <p>Due: 10-jun-25</p>
              <strong>&#36;100</strong>
            </div>
            <Button children={"Make Payment"} />
          </article>
        </section>

        <section className={styles.sec_05}>
          <h3>Collateral</h3>
          <article>
            <div>
              {/* <FaPassport size={18} /> */}
              B23456789
            </div>

            <div>
              {/* <FaPassport size={18} /> */}
              B23456789
            </div>

            <div>
              {/* <FaPassport size={18} /> */}
              B23456789
            </div>
          </article>

          <footer>
            <h3>Comment</h3>
            <p>He paid on time, good customer.</p>
          </footer>
        </section>

        <section className={styles.sec_08}></section>
      </div>
    </div>
  );
}

export default Profile;

// At admin side you will hide MAKE PAYMENT BUTTON,

// At user side you will hide COLLATERAL SECTION, REVIEW SECTION,

// Profile header will be change to BORROWER PROFILE
