import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const MilkRateFormAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <select name="milkType" className="form-control">
                <option value="cow">Cow Milk</option>
                <option value="buffalo">Buffalo Milk</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="number" className="form-control"
                name="ratePerLitre"
                placeholder="Rate Per Litre (₹)"
              />
            </CCol>
            <CCol>
              <input
                type="date" className="form-control"
                name="effectiveFrom"
                placeholder="Effective From Date"
              />
            </CCol>
            <CCol>
              <input
                type="date" className="form-control"
                name="effectiveTo"
                placeholder="Effective To Date"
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
              <select name="rateType" className="form-control">
                <option value="fixed">Fixed Rate</option>
                <option value="fatBased">Fat Based Rate</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="number" className="form-control"
                name="discountPercent"
                placeholder="Discount % (optional)"
              />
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

export default MilkRateFormAddEdit;
