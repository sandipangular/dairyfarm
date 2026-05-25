import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const MilkRate = () => {
 
   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "ratePerLitre", label: "Rate Per Litre", isfilter: false },
      { key: "effectiveFromDate", label: "Effective From Date", isfilter: false },
      { key: "effectiveEndDate", label: "Effective To Date", isfilter: false },
      { key: "billingCycle", label: "Billing Cycle", isfilter: false },
      { key: "rateType", label: "Rate Type", isfilter: false },
      { key: "discountPercent", label: "Discount Percent", isfilter: false },
      { key: "action", label: "Action", isfilter: false }
  ]

  const tableData =[
    {
      id:1,
      ratePerLitre:'buffalo milk',
      effectiveFromDate:7,
      effectiveEndDate:9,
      billingCycle:7,
      rateType:9,
      discountPercent:'liter',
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
    navigateURL('/admin/configurations/milk-rate/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Milk Rate setup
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
  export default MilkRate;