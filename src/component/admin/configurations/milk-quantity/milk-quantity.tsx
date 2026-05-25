import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const MilkQuantityForm = () => {
 
   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "type", label: "Morning Default Qty (L)", isfilter: false },
      { key: "deliveryRadius", label: "Evening Default Qty (L)", isfilter: false },
      { key: "deliveryAreas", label: "Weekend Qty (L)", isfilter: false },
      { key: "deliveryDays", label: "Min Quantity (L)", isfilter: false },
      { key: "minOrderQuantity", label: "Max Quantity (L)", isfilter: false },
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
    navigateURL('/admin/configurations/milk-quantity/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Milk Quantity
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
  export default MilkQuantityForm;