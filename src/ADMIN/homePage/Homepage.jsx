import React from "react";
import styles from "../homePage/homePage.module.scss";
import { TiMessage } from "react-icons/ti";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import NavBar from "../_components/navBar/NavBar";
function Homepage() {
  const navigate = useNavigate();
  return (
    <div className={styles.parent_wrapper}>
      <NavBar pageHeader={"Dashboard"} icon={<TiMessage />} />
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <h3>Overview</h3>
          <article>
            <div>
              <p>Total Disbursed</p>
              <strong>&pound;7,000</strong>
            </div>

            <div>
              <p>Total Profit</p>
              <strong>&#8358;4,000,000</strong>
            </div>

            <div>
              <p>All Users</p>
              <strong>120</strong>
            </div>

            <div>
              <p>Collateral Items</p>
              <strong>22</strong>
            </div>
          </article>
        </section>

        <section className={styles.sec_02}>
          <div>
            <p> New Application</p>
            <span>{"(2)"}</span>
          </div>

          <button onClick={() => navigate("/applications")}>
            View <FaArrowRight />
          </button>
        </section>

        <section className={styles.sec_03}>
          <h3>Active Users</h3>
          <article>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Interest</th>
                  <th>Loan</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div onClick={() => navigate("/profile")}>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight
                        onClick={() => navigate("/profile")}
                      />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight
                        onClick={() => navigate("/profile")}
                      />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight
                        onClick={() => navigate("/profile")}
                      />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight
                        onClick={() => navigate("/profile")}
                      />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
                <tr>
                  <td>
                    Umar Abdulkareem{" "}
                    <div>
                      <FaRegArrowAltCircleRight />
                    </div>
                  </td>
                  <td>&#8358;201,000</td>
                  <td>&pound;1,000</td>
                </tr>
              </tbody>
            </table>
          </article>
        </section>

        <section className={styles.sec_04}>No More!</section>
      </div>
    </div>
  );
}

export default Homepage;
