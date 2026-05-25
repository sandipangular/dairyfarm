import { useNavigate } from "react-router-dom";
import CustemDatatable from "../../../common/custemDatatable/custemDatatable";

const PaymentSettings = () =>{

   const navigateURL = useNavigate();

  const tableHeaders =[
      { key: "id", label: "ID", isfilter: false },
      { key: "paymentMode", label: "Payment Mode", isfilter: false },
      { key: "upiId", label: "UPIId", isfilter: false },
      { key: "bankName", label: "Bank Name", isfilter: false },
      { key: "accountNumber", label: "Account Number", isfilter: false },
      { key: "ifscCode", label: "ifsC Code", isfilter: false },
      { key: "billingCycle", label: "Billing Cycle", isfilter: false },
      { key: "dueDays", label: "Due Days", isfilter: false },
      { key: "autoReminderSMS", label: "Auto Reminder SMS", isfilter: false },
      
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
    navigateURL('/admin/configurations/payment/add-edit');
  }

  
  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createMilkSetting}>
          <i className="icon-add_circle"></i> Create Payment Settings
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
export default PaymentSettings;