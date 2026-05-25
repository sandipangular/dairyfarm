import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const HolidaySetupFormAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <input
                type="text" className="form-control"
                name="holidayName"
                placeholder="Holiday Name"
              />
            </CCol>
            <CCol>
              <input
                type="date" className="form-control"
                name="holidayDate"
                placeholder="Holiday Date"
              />
            </CCol>
            <CCol>
              <select name="deliveryOnHoliday" className="form-control">
                <option value="no">No Delivery</option>
                <option value="yes">Delivery Available</option>
              </select>
            </CCol>
            <CCol>
              <select name="billingOnHoliday" className="form-control">
                <option value="no">No Billing</option>
                <option value="yes">Bill as Normal</option>
              </select>
            </CCol>
            <CCol>
              <input type="text" name="note" className="form-control" placeholder="Note (optional)" />
            </CCol>
            <CCol>
              <select name="recurringYearly" className="form-control">
                <option value="true">Repeat Every Year</option>
                <option value="false">One Time Only</option>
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

export default HolidaySetupFormAddEdit;
