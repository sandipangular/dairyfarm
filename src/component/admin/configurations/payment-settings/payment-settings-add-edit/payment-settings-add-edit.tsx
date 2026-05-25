import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const PaymentSettingsFormAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <select name="paymentMode" className="form-control">
                <option value="cash">Cash</option>
                <option value="upi">UPI</option>
                <option value="bank">Bank Transfer</option>
                <option value="all">All Methods</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="text"
                name="upiId"
                className="form-control"
                placeholder="UPI ID"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                name="bankName"
                className="form-control"
                placeholder="Bank Name"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                name="accountNumber"
                className="form-control"
                placeholder="Account Number"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                name="ifscCode"
                className="form-control"
                placeholder="IFSC Code"
              />
            </CCol>
            <CCol>
              <select name="billingCycle" className="form-control">
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="number"
                name="dueDays"
                className="form-control"
                placeholder="Payment Due Days"
              />
            </CCol>
            <CCol>
              <select name="autoReminderSMS" className="form-control">
                <option value="true">Send SMS Reminder</option>
                <option value="false">No Reminder</option>
              </select>
            </CCol>
          </CRow>
          <CRow
            className="justify-content-end"
            xs={{ cols: 1, gutter: 2 }}
            lg={{ cols: 3, gutter: 3 }}
          >
            <CCol className="justify-content-end d-flex">
              <Button
                type="submit"
                text="Submit"
                className="btn btn-primary mt-4"
              >
                {" "}
              </Button>
            </CCol>
          </CRow>
        </CContainer>
      </form>
    </div>
  );
};

export default PaymentSettingsFormAddEdit;
