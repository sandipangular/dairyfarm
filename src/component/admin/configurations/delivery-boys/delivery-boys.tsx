import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const DeliveryBoy = () => {
 
   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "fullName", label: "Full Name", isfilter: false },
      { key: "mobileNumber", label: "Mobile Number", isfilter: false },
      { key: "email", label: "Email (optional)", isfilter: false },
      { key: "address", label: "Address", isfilter: false },
      { key: "assignedzone", label: "Assigned Zone", isfilter: false },
      { key: "shift", label: "Shift", isfilter: false },
      { key: "vehiclenumber", label: "Vehicle Number", isfilter: false },
      { key: "action", label: "Action", isfilter: false }
  ]

  const tableData =[
    {
      id:1,
      fullName:'buffalo milk',
      mobileNumber:7,
      email:9,
      address:7,
      assignedzone:9,
      shift:'liter',
      vehiclenumber:'Morning',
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
    navigateURL('/admin/configurations/delivery-boys/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Delivery Boy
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
  export default DeliveryBoy;