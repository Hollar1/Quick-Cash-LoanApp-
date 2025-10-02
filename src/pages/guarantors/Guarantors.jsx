import styles from "../guarantors/guarantors.module.scss";
import TopBar from "../../components/topBar/TopBar";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { useState } from "react";
import { Failed, Success } from "../../components/modal/modal";
function Guarantors() {
  const [showLastGuarantor, setShowLastGuarantor] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailedModal, setShowFailedModal] = useState(false);
  return (
    <div className={styles.parent_wrapper}>
      <TopBar pageName={"Guarantor Details"} />
      {showSuccessModal && <Success />}
      {showFailedModal && <Failed />}
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <section style={{ paddingTop: 10 }}>
            <h3>Guarantor 1</h3>

            <article>
              <div>
                <Input label_text={"Full Name"} />
              </div>
              <div>
                <Input label_text={"Passport Number"} />
              </div>
              <div>
                <Input label_text={"Expiry Date"} />
              </div>
            </article>
          </section>
        </section>

        <section className={styles.sec_01}>
          <section>
            <h3>Guarantor 2</h3>
            <article>
              <div>
                <Input label_text={"Full Name"} />
              </div>
              <div>
                <Input label_text={"Passport Number"} />
              </div>
              <div>
                <Input label_text={"Expiry Date"} />
              </div>
            </article>
          </section>
        </section>

        {showLastGuarantor && (
          <section className={styles.sec_01}>
            <section>
              <h3>Guarantor 3</h3>
              <article>
                <div>
                  <Input label_text={"Full Name"} />
                </div>
                <div>
                  <Input label_text={"Passport Number"} />
                </div>
                <div>
                  <Input label_text={"Expiry Date"} />
                </div>
              </article>
            </section>
          </section>
        )}
        <div className={styles.button}>
          <button onClick={() => setShowLastGuarantor(!showLastGuarantor)}>
            Add Guarantors
          </button>
        </div>

        <section style={{ marginTop: 10 }}>
          <Button
            onClick={() => setShowSuccessModal(true)}
            children={"Submit Application"}
          />
        </section>

        {showLastGuarantor && <nav></nav>}
      </div>
    </div>
  );
}

export default Guarantors;
