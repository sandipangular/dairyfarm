import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const MilkQuantityFormAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <input
                type="number"  className="form-control"
                name="morningDefault"
                placeholder="Morning Default Qty (L)"
              />
            </CCol>
            <CCol>
              <input
                type="number"  className="form-control"
                name="eveningDefault"
                placeholder="Evening Default Qty (L)"
              />
            </CCol>
            <CCol>
              <input
                type="number"  className="form-control"
                name="weekendQty"
                placeholder="Weekend Qty (L)"
              />
            </CCol>
            <CCol>
              <input
                type="number"  className="form-control"
                name="minQty"
                placeholder="Min Quantity (L)"
              />
            </CCol>
            <CCol>
              <input
                type="number"  className="form-control"
                name="maxQty"
                placeholder="Max Quantity (L)"
              />
            </CCol>
            <CCol>
              <select name="quantityChangeAllowed"  className="form-control">
                <option value="yes">Customer Can Change Qty</option>
                <option value="no">Fixed Quantity</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="number"  className="form-control"
                name="quantityChangeDeadlineHrs"
                placeholder="Change Deadline (hours before delivery)"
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
export default MilkQuantityFormAddEdit;
