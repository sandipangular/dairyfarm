import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const TimeSlotFormAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <input
                type="text"
                className="form-control"
                name="slotName"
                placeholder="Slot Name (e.g. Morning)"
              />
            </CCol>
            <CCol>
              <input
                type="time"
                className="form-control"
                name="startTime"
                placeholder="Start Time"
              />
            </CCol>
            <CCol>
              <input
                type="time"
                className="form-control"
                name="endTime"
                placeholder="End Time"
              />
            </CCol>
            <CCol>
              <select name="shift" className="form-control">
                <option value="morning">Morning</option>
                <option value="evening">Evening</option>
              </select>
            </CCol>
            <CCol>
              <input
                type="number"
                className="form-control"
                name="maxOrders"
                placeholder="Max Orders in Slot"
              />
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

export default TimeSlotFormAddEdit;
