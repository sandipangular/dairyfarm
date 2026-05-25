import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const GeneralSettingsFormAddEdit = () => {

  

  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="dairyName"
                placeholder="Dairy / Farm Name"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="ownerName"
                placeholder="Owner Name"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="mobileNumber"
                placeholder="Mobile Number"
              />
            </CCol>
            <CCol>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Email Address"
              />
            </CCol>
            <CCol>
              <textarea
                className="form-control"
                name="address"
                placeholder="Full Address"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="city"
                placeholder="City"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="pincode"
                placeholder="Pincode"
              />
            </CCol>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="gstNumber"
                placeholder="GST Number (optional)"
              />
            </CCol>
            <CCol>
              <input type="file" className="form-control" name="logo" />{" "}
            </CCol>
            {/* <CCol>
                <select name="language" className="form-control">
                <option value="en">English</option>
                <option value="mr">Marathi</option>
                <option value="hi">Hindi</option>
                </select>
            </CCol> */}
          </CRow>
          <CRow className="justify-content-end" xs={{ cols: 1, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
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

export default GeneralSettingsFormAddEdit;
