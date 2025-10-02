import { useEffect, useState } from "react";
import Button from "../../components/button/Button";
import Input from "../../components/input/Input";
import TopBar from "../../components/topBar/TopBar";
import styles from "../loanForm/loanForm.module.scss";
import { Failed, Success } from "../../components/modal/modal";
import { useNavigate } from "react-router-dom";

function LoanForm() {
  const navigate = useNavigate();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailedModal, setShowFailedModal] = useState(false);
  const [loanFormDetails, setLoanFormDetails] = useState({
    amount: "",
    house_number: "",
    street: "",
    town_city: "",
    postcode: "",
    passport_number: "",
    passport_expiry_date: "",
  });

  const totalFields = Object.keys(loanFormDetails);
  const completedField = totalFields.filter(
    (completed) => loanFormDetails[completed] !== ""
  );

  const percentageCompleted =
    (completedField.length / totalFields.length) * 100;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setLoanFormDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProceed = () => {
    if (
      loanFormDetails.amount === "" ||
      loanFormDetails.house_number === "" ||
      loanFormDetails.street === "" ||
      loanFormDetails.town_city === "" ||
      loanFormDetails.postcode === "" ||
      loanFormDetails.passport_number === "" ||
      loanFormDetails.passport_expiry_date === ""
    ) {
      setShowFailedModal(true);
      setTimeout(() => {
        setShowFailedModal(false);
      }, 3000);
    } else {
      localStorage.setItem("loanInformation", JSON.stringify(loanFormDetails));
      navigate("/loan-summary");
    }
  };
  return (
    <div className={styles.parent_wrapper}>
      <TopBar pageName={"Application Form"} />
      {showFailedModal && (
        <Failed header={"Failed!"} body={"All fields are mandatory"} />
      )}
      <div className={styles.wrapper}>
        <form
          autoComplete="off"
          name="fake-form"
          onSubmit={(e) => {
            e.preventDefault();
            setShowSuccessModal(true);
            setTimeout(() => {
              setShowSuccessModal(false);
            }, 5000);
          }}
        >
          <input
            type="text"
            name="fake-address"
            autoComplete="off"
            style={{ display: "none" }}
          />
          <section className={styles.sec_01}>
            <aside style={{ width: `${percentageCompleted}%` }}></aside>
            <div
              className={
                percentageCompleted === 100 ? styles.div_completed : null
              }
            >{`${percentageCompleted.toLocaleString().slice(0, 3)}%`}</div>
          </section>
          <section className={styles.sec_02}>
            <header>
              <h3>How much would you like to borrow?</h3>
            </header>

            <div>
              <Input
                placeholder="Example: 1,000"
                value={loanFormDetails.amount}
                name="amount"
                inputMode="numeric"
                onChange={handleOnChange}
                autoComplete="new-amount"
              />
            </div>
          </section>

          <section className={styles.sec_03}>
            <h3>What's your address?</h3>

            <article>
              <div>
                <Input
                  label_text="House number or name"
                  value={loanFormDetails.house_number}
                  name="house_number"
                  onChange={handleOnChange}
                  autoComplete="new-house"
                  inputMode={"numeric"}
                />
              </div>

              <div>
                <Input
                  label_text="Street"
                  value={loanFormDetails.street}
                  name="street"
                  onChange={handleOnChange}
                  autoComplete="new-street"
                />
              </div>

              <div>
                <Input
                  label_text="Town/City"
                  value={loanFormDetails.town_city}
                  name="town_city"
                  onChange={handleOnChange}
                  autoComplete="new-town"
                />
              </div>

              <div>
                <Input
                  label_text="Postcode"
                  value={loanFormDetails.postcode}
                  name="postcode"
                  onChange={handleOnChange}
                  autoComplete="new-post"
                />
              </div>

              <div>
                <Input
                  style_input_div={styles.div_A}
                  placeholder="B202500000"
                  label_text="Passport Num"
                  value={loanFormDetails.passport_number}
                  name="passport_number"
                  onChange={handleOnChange}
                  autoComplete="new-number"
                />

                <Input
                  style_input={styles.input}
                  style_input_div={styles.div}
                  type="date"
                  label_text="Expiry Date"
                  value={loanFormDetails.passport_expiry_date}
                  name="passport_expiry_date"
                  onChange={handleOnChange}
                  autoComplete="new-date"
                />
              </div>

              <div>
                <Button
                  children={"Proceed"}
                  type={"submit"}
                  onClick={handleProceed}
                />
              </div>
            </article>
          </section>
        </form>
      </div>
    </div>
  );
}

export default LoanForm;
