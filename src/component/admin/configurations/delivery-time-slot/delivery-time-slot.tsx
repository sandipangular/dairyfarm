import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const TimeSlot = () => {
 
   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "slotName", label: "Slot Name (e.g. Morning)", isfilter: false },
      { key: "startTime", label: "Start Time", isfilter: false },
      { key: "endTime", label: "End Time", isfilter: false },
      { key: "shift", label: "Shift", isfilter: false },
      { key: "maxOrders", label: "Max Orders in Slot", isfilter: false },
      { key: "isActive", label: "isActive", isfilter: false },
      { key: "action", label: "Action", isfilter: false }
  ]

  const tableData =[
    {
      id:1,
      slotName:'buffalo milk',
      startTime:7,
      endTime:9,
      shift:7,
      maxOrders:9,
      isActive:'liter',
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
    navigateURL('/admin/configurations/time-slot/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Delivery Time Slote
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
  export default TimeSlot;