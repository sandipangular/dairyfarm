import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const MilkSetting = () => {
 
   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "type", label: "Milk Type", isfilter: false },
      { key: "fat", label: "Fat %", isfilter: false },
      { key: "SNF", label: "SNF", isfilter: false },
      { key: "minfat", label: "Min Fat Accepted", isfilter: false },
      { key: "maxfat", label: "Max Fat Accepted", isfilter: false },
      { key: "measurementUnit", label: "Measurement Unit", isfilter: false },
      { key: "collectionTime", label: "Collection Time", isfilter: false },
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
    navigateURL('/admin/configurations/milk-settings/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Milk Setting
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
  export default MilkSetting;