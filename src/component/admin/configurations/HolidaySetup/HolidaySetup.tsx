import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const HolidaySetup = () =>{

   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "holidayName", label: "Holiday Name", isfilter: false },
      { key: "holidayDate", label: "Holiday Date", isfilter: false },
      { key: "deliveryOnHoliday", label: "Delivery On Holiday", isfilter: false },
      { key: "billingOnHoliday", label: "Billing On Holiday", isfilter: false },
      { key: "ifscCode", label: "note", isfilter: false },
      
      { key: "action", label: "Action", isfilter: false }
  ]

  const tableData =[
    {
      id:1,
      type:'buffalo milk',
      fat:7,
      SNF:9,
      minfat:7,
      maxfat:9,
      measurementUnit:'liter',
      collectionTime:'Morning',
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
    navigateURL('/admin/configurations/holiday/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Holiday 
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
export default HolidaySetup;