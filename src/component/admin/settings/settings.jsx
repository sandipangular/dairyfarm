import { useEffect, useState } from "react";
import CustemDatatable from "../../common/custemDatatable/custemDatatable";
import CustemModal from "../../common/custemModal/custemModal";
const Settings = () => {
  const [confirmModalVisible, setconfirmModalVisible] = useState(false);

  const tableHeaders = [
    { key: "id", label: "ID", isfilter: true },
    { key: "name", label: "Name", isfilter: false },
    { key: "email", label: "Email", isfilter: false },
    { key: "action", label: "Action", isfilter: false },
  ];
  const tableData = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },{
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },{
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },{
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },{
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },{
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },{
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },

     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },

     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },

     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },

     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
     {
      id: 3,
      name: "Bob Johnson",
      email: "bob.johnson@example.com",
      action: [{ type: "view" }, { type: "edit" }, { type: "delete" }],
    },
  ];

  const handleTableAction = (type, row) => {
    console.log("Action:", type);
    console.log("Row Data:", row);
    if (type == "delete") {
      setconfirmModalVisible(true);
    }
  };

  return (
    <>
      <div className="sectionWrapper">
        <CustemDatatable
          header={tableHeaders}
          onActionClick={handleTableAction}
          tableItems={tableData}
        ></CustemDatatable>

        
        <CustemModal
          isOpen={confirmModalVisible}
          onClose={() => setconfirmModalVisible(false)}
          onConfirm={() => {
            setconfirmModalVisible(false);
          }}
        />
      </div>
    </>
  );
};
export default Settings;
