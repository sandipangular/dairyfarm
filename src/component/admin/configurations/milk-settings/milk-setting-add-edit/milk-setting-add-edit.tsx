import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const MilkSettingsAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <select name="milkType" className="form-control">
                <option value="cow">Cow Milk</option>
                <option value="buffalo">Buffalo Milk</option>
                <option value="mixed">Mixed</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="number"
                className="form-control"
                name="defaultFatPercent"
                placeholder="Default Fat %"
              />
            </CCol>
            <CCol>
              <input
                type="number"
                className="form-control"
                name="defaultSnfPercent"
                placeholder="Default SNF %"
              />
            </CCol>
            <CCol>
              <input
                type="number"
                className="form-control"
                name="minFatAccepted"
                placeholder="Min Fat Accepted"
              />
            </CCol>
            <CCol>
              <input
                type="number"
                className="form-control"
                name="maxFatAccepted"
                placeholder="Max Fat Accepted"
              />
            </CCol>
            <CCol>
              <select name="measurementUnit" className="form-control">
                <option value="liter">Litre</option>
                <option value="kg">Kilogram</option>
              </select>
            </CCol>
            <CCol>
              <select name="collectionTime" className="form-control">
                <option value="morning">Morning</option>
                <option value="evening">Evening</option>
                <option value="both">Both</option>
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
export default MilkSettingsAddEdit;
