import { CCol, CContainer, CRow } from "@coreui/react";
import Button from "../../../../common/Button";

const DeliverySetupFormAddEdit = () => {
  return (
    <div className="sectionWrapper">
      <form>
        <CContainer>
          <CRow xs={{ cols: 2, gutter: 2 }} lg={{ cols: 3, gutter: 3 }}>
            <CCol>
              <select name="deliveryType" className="form-control">
                <option value="home">Home Delivery</option>
                <option value="pickup">Pickup Point</option>
                <option value="both">Both</option>
              </select>
            </CCol>
            <CCol>
              <input className="form-control"
                type="number"
                name="deliveryRadius"
                placeholder="Delivery Radius (km)"
              />
            </CCol>
            <CCol>
              <input className="form-control"
                type="text"
                name="deliveryAreas"
                placeholder="Delivery Areas / Zones"
              />
            </CCol>
            <CCol>
              <select name="deliveryDays" className="form-control">
                <option value="all">All Days</option>
                <option value="weekdays">Weekdays Only</option>
                <option value="custom">Custom</option>
              </select>
            </CCol>
            <CCol>
              <input className="form-control"
                type="number"
                name="minOrderQuantity"
                placeholder="Min Order Quantity (L)"
              />{" "}
            </CCol>
            <CCol>
              <input className="form-control"
                type="number"
                name="maxOrderQuantity"
                placeholder="Max Order Quantity (L)"
              />
            </CCol>
            <CCol>
              <input className="form-control"
                type="text"
                name="deliveryNote"
                placeholder="Delivery Instructions"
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

export default DeliverySetupFormAddEdit;;
