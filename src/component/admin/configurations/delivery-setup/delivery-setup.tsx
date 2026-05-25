import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const DeliverySetup = () => {
 
   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "type", label: "Delivery Type", isfilter: false },
      { key: "deliveryRadius", label: "Delivery Radius", isfilter: false },
      { key: "deliveryAreas", label: "Delivery Areas", isfilter: false },
      { key: "deliveryDays", label: "Delivery Days", isfilter: false },
      { key: "minOrderQuantity", label: "Min Order Quantity", isfilter: false },
      { key: "maxOrderQuantity", label: "Max Order Quantity", isfilter: false },
      { key: "deliveryNote", label: "Delivery Note", isfilter: false },
      { key: "action", label: "Action", isfilter: false }
  ]

  const tableData =[
    {
      id:1,
      type:'buffalo milk',
      deliveryRadius:7,
      deliveryAreas:9,
      deliveryDays:7,
      minOrderQuantity:9,
      maxOrderQuantity:'liter',
      deliveryNote:'Morning',
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    }
    
  ]


  const handleTableAction = (type: any, row: any) => {
    console.log("Action:", type);
    console.log("Row Data:", row);
    if (type == "delete") {
      //setconfirmModalVisible(true);
    }
  };

  const createMilkSetting = () =>{
    navigateURL('/admin/configurations/delivery/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Delivery Setup
        </a>
      </div>
      <CustemDatatable
        header={tableHeaders}
        onActionClick={handleTableAction}
        tableItems={tableData}
      ></CustemDatatable>
    </div>
  );
}
  export default DeliverySetup;