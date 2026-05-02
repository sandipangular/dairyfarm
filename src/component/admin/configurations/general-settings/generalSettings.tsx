import CustemDatatable from "../../../common/custemDatatable/custemDatatable";
import { useNavigate } from "react-router-dom";

const GeneralSettingsForm = () => {
  const navigateURL =useNavigate();
  const handleTableAction = (type: any, row: any) => {
    console.log("Action:", type);
    console.log("Row Data:", row);
    if (type == "delete") {
      //setconfirmModalVisible(true);
    }
  };

  const createGeneralSetting = () => {
    navigateURL('/admin/configurations/general/add-edit');
  }

  const tableHeaders = [
    { key: "id", label: "ID", isfilter: false },
    { key: "dairyName", label: "Dairy Name", isfilter: false },
    { key: "ownerName", label: "Owner Name", isfilter: false },
    { key: "mobileNumber", label: "Mobile Number", isfilter: false },
    { key: "email", label: "Email", isfilter: false },
    { key: "address", label: "Address", isfilter: false },
    { key: "city", label: "City", isfilter: false },
    { key: "pincode", label: "Pincode", isfilter: false },
    { key: "gstNumber", label: "GST Number", isfilter: false },
    { key: "logo", label: "logo", isfilter: false },
    { key: "action", label: "Action", isfilter: false },
  ];

  const tableData = [
    {
      id: 1,
      dairyName: "Green Pastures Dairy",
      ownerName: "John Doe",
      mobileNumber: "+1-555-010-1234",
      email: "john@greenpastures.com",
      address: "123 Farm Road",
      city: "Springfield",
      pincode: "62704",
      gstNumber: "22AAAAA0000A1Z5",
      logo: "https://example.com/logos/green.png",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      dairyName: "Alpine Milk Co.",
      ownerName: "Sarah Smith",
      mobileNumber: "+1-555-010-5678",
      email: "sarah@alpinemilk.io",
      address: "45 Mountain View Dr",
      city: "Boulder",
      pincode: "80301",
      gstNumber: "08BBBBB1111B2Z2",
      logo: "https://example.com/logos/alpine.png",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 3,
      dairyName: "Golden Cow Organics",
      ownerName: "Michael Chen",
      mobileNumber: "+1-555-010-9988",
      email: "m.chen@goldencow.net",
      address: "888 Pasture Lane",
      city: "Madison",
      pincode: "53703",
      gstNumber: "27CCCCC2222C3Z9",
      logo: "https://example.com/logos/golden.png",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
  ];

  return (
    <div className="sectionWrapper">
      <div className="PageActionWrapper">
        <a onClick={createGeneralSetting}>
          <i className="icon-add_circle"></i> Create General Setting
        </a>
      </div>
      <CustemDatatable
        header={tableHeaders}
        onActionClick={handleTableAction}
        tableItems={tableData}
      ></CustemDatatable>
    </div>
  );
};

export default GeneralSettingsForm;
