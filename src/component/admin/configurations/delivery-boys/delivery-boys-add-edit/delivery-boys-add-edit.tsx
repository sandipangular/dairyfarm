import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const DeliveryBoyFormAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Full Name"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                name="mobile"
                className="form-control"
                placeholder="Mobile Number"
              />
            </CCol>
            <CCol>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email (optional)"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                name="address"
                className="form-control"
                placeholder="Address"
              />
            </CCol>
            <CCol>
              <select name="assignedZone" className="form-control">
                <option value="">Select Zone</option>
                <option value="zone1">Zone 1</option>
                <option value="zone2">Zone 2</option>
              </select>
            </CCol>
            <CCol>
              <select name="shift" className="form-control">
                <option value="morning">Morning</option>
                <option value="evening">Evening</option>
                <option value="both">Both</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="vehicleNumber"
                placeholder="Vehicle Number"
              />
            </CCol>
            <CCol>
              <input type="file" name="photo" /> {/* Photo */}
            </CCol>
            <CCol>
              <select name="isActive" className="form-control">
                <option value="true">Active</option>
                <option value="false">Inactive</option>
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

export default DeliveryBoyFormAddEdit;
