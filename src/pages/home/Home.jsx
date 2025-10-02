import Hero from "../../components/hero/Hero";
import styles from "../home/home.module.scss";
import { FaRegFileLines, FaRegThumbsUp } from "react-icons/fa6";
import { CiCircleCheck } from "react-icons/ci";
import {
  FaPoundSign,
  FaWhatsapp,
  FaRegUserCircle,
} from "react-icons/fa";
import {} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import Button from "../../components/button/Button";
import male_icon from "../../assets/images/male_icon.webp";
import feMale_icon from "../../assets/images/female_icon.webp";
import TopBar from "../../components/topBar/TopBar";
import { RiMenuFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();

  const userToken = localStorage.getItem("userToken");

  const handle_user_icon_isClick = () => {
    if (userToken) {
      navigate("/profile");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className={styles.parent_wrapper}>
      <TopBar
        goBack={""}
        menu_icon={<RiMenuFill fontSize={28} />}
        user_icon={<FaRegUserCircle fontSize={30} />}
        user_icon_isClick={handle_user_icon_isClick}

      />
      <div className={styles.hero_div}>
        <Hero />
      </div>
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <h2>Welcome To QuickFund</h2>
          <p>
            Need quick cash without the stress of banks? We offer fast private
            loans from £200 to £2,000 with flexible repayment. Just pay 10%
            monthly until the full amount is returned. No credit checks — just
            simple terms and secure passport collateral.
          </p>
        </section>
        <section className={styles.sec_02}>
          <h3>How It Works</h3>

          <div>
            <aside>
              <FaRegFileLines />
            </aside>
            <article>
              <strong>Apply Online</strong>
              <p>Complete our simple online application in minutes.</p>
            </article>
          </div>

          <div>
            <aside>
              <FaRegThumbsUp />
            </aside>
            <article>
              <strong>Get Approved</strong>
              <p>Our team reviews your application quickly and decide.</p>
            </article>
          </div>

          <div>
            <aside>
              <FaPoundSign />
            </aside>
            <article>
              <strong>Receive Funds</strong>
              <p>Funds are transferred to your account within hours.</p>
            </article>
          </div>
        </section>
        <section className={styles.sec_03}>
          <h3>Loan Terms</h3>
          <p>
            Borrow between £200 and £2,000 Pay only 10% per month of the amount
            you borrowed Repay gradually until the full amount is returned No
            hidden fees, no early repayment penalties. <br />
          </p>
          <div>
            <h4>Example:</h4>
            If you borrow £1,000 → You pay £100/month until you return the
            £1,000.
          </div>
        </section>

        <section className={styles.sec_04}>
          <h3>Why Choose Us ?</h3>

          <article>
            <div>
              <CiCircleCheck fontSize={28} color="#0884c2" />

              <p>Fast Approval</p>
            </div>
            <div>
              <CiCircleCheck fontSize={28} color="#0884c2" />

              <p>Flexible Repayment Options</p>
            </div>
            <div>
              <CiCircleCheck fontSize={28} color="#0884c2" />

              <p>Transparent Terms</p>
            </div>
            <div>
              <CiCircleCheck fontSize={28} color="#0884c2" />

              <p>Excellent Customer Support</p>
            </div>
          </article>
        </section>

        <section className={styles.sec_05}>
          <h3>Apply Today</h3>
          <Button
            children={"Start Application"}
            onClick={() => navigate("/collateral")}
          />
        </section>

        <section className={styles.sec_06}>
          <h3>Testimonials</h3>
          <article>
            <div>
              <img src={feMale_icon} alt="" />
              <strong>
                Sarah Thompson <p>2 months ago</p>
              </strong>
            </div>

            <aside>
              I borrowed £1,000 when I urgently needed help fixing my car. The
              process was fast, no unnecessary paperwork. paid 10% monthly, and
              got my documents back after repayment.
            </aside>
          </article>
        </section>

        <section className={styles.sec_07}>
          <h3>Contact Us</h3>

          <article>
            <div>
              <FaWhatsapp fontSize={25} color="#0884c2" /> Whatsapp
            </div>

            <div>
              <MdOutlineEmail fontSize={25} color="#0884c2" /> Email
            </div>
            <div>
              <IoCallOutline fontSize={25} color="#0884c2" />
              Call
            </div>
          </article>
        </section>
      </div>
      <section className={styles.sec_08}>
        <div>
          <button>Terms Of Services</button>
          <button>Privacy Policy</button>
        </div>

        <div>
          <button>Contact Us</button>
        </div>

        <div>&copy; 2023 QuickLoan. All right reserved.</div>
      </section>
    </div>
  );
}

export default Home;
