import { CTable } from '@coreui/react'
import { useEffect, useState } from 'react'
import CustemDatatable from "../../common/custemDatatable/custemDatatable";

const Users = () =>{

    const [userlist, setUserList] = useState([]);

     const columns = [
    {
      key: 'id',
      label: 'Sr.no',
    },
    {
      key: 'username',
      label: 'User name',
    },
    {
      key: 'firstName',
      label: 'First Name',
    },
    {
      key: 'firstName',
      label: 'Last Name',
    },
    // {
    //   key: 'role',
    //   label: 'Role',
    // },
    {
      key: 'role',
      label: 'isActive',    
    },
    {
      key: 'mobileNumber',
      label: 'Mobile Number',
    },
    {
      key: 'address',
      label: 'Address',
    },
        {
      key: 'milkStartDate',
      label: 'Milk start Date',
    },
    {
      key: 'milkEndDate',
      label: 'Milk End Date',
    },
    {
      key: 'milkQuantity',
      label: 'Milk Quanity',
    },
    {
      key: 'deliveryBoy',
      label: 'Delivery Boy',
    },
    {
      key: 'deliveryTime',
      label: 'Delivery Time',
    },
    {
      key: 'email',
      label: 'Email',
    },
    {
      key: 'birthDate',
      label: 'Birth Date',
    },
  ]


const tableData = [
  {
    id: 1,
    username:      'sandip_g',
    firstName:     'Sandip',
    lastName:      'Gavali',
    isActive:      true,
    mobileNumber:  '9876543210',
    address:       'Kolhapur, Maharashtra',
    milkStartDate: '2024-01-01',
    milkEndDate:   '2024-06-30',
    milkQuantity:  '2L',
    deliveryBoy:   'Raju Patil',
    deliveryTime:  '06:00 AM',
    email:         'sandip@example.com',
    birthDate:     '1995-05-15',
    // action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 2,
    username:      'priya_m',
    firstName:     'Priya',
    lastName:      'More',
    isActive:      false,
    mobileNumber:  '9823456710',
    address:       'Pune, Maharashtra',
    milkStartDate: '2024-02-01',
    milkEndDate:   '2024-07-31',
    milkQuantity:  '1L',
    deliveryBoy:   'Suresh Yadav',
    deliveryTime:  '07:00 AM',
    email:         'priya@example.com',
    birthDate:     '1998-08-22',
   // action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 3,
    username:      'rahul_k',
    firstName:     'Rahul',
    lastName:      'Kulkarni',
    isActive:      true,
    mobileNumber:  '9712345678',
    address:       'Nashik, Maharashtra',
    milkStartDate: '2024-03-01',
    milkEndDate:   '2024-08-31',
    milkQuantity:  '3L',
    deliveryBoy:   'Amol Desai',
    deliveryTime:  '06:30 AM',
    email:         'rahul@example.com',
    birthDate:     '1993-11-10',
  //  action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 4,
    username:      'sneha_j',
    firstName:     'Sneha',
    lastName:      'Jadhav',
    isActive:      true,
    mobileNumber:  '9654321098',
    address:       'Aurangabad, Maharashtra',
    milkStartDate: '2024-01-15',
    milkEndDate:   '2024-09-15',
    milkQuantity:  '1.5L',
    deliveryBoy:   'Vijay Shinde',
    deliveryTime:  '07:30 AM',
    email:         'sneha@example.com',
    birthDate:     '1997-03-05',
   // action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 5,
    username:      'amit_p',
    firstName:     'Amit',
    lastName:      'Pawar',
    isActive:      false,
    mobileNumber:  '9543210987',
    address:       'Nagpur, Maharashtra',
    milkStartDate: '2024-04-01',
    milkEndDate:   '2024-10-01',
    milkQuantity:  '2L',
    deliveryBoy:   'Raju Patil',
    deliveryTime:  '06:00 AM',
    email:         'amit@example.com',
    birthDate:     '1990-07-19',
   // action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 6,
    username:      'pooja_s',
    firstName:     'Pooja',
    lastName:      'Salunkhe',
    isActive:      true,
    mobileNumber:  '9432109876',
    address:       'Solapur, Maharashtra',
    milkStartDate: '2024-05-01',
    milkEndDate:   '2024-11-30',
    milkQuantity:  '2.5L',
    deliveryBoy:   'Suresh Yadav',
    deliveryTime:  '08:00 AM',
    email:         'pooja@example.com',
    birthDate:     '1996-12-25',
   // action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 7,
    username:      'nikhil_b',
    firstName:     'Nikhil',
    lastName:      'Bhosale',
    isActive:      true,
    mobileNumber:  '9321098765',
    address:       'Satara, Maharashtra',
    milkStartDate: '2024-02-15',
    milkEndDate:   '2024-08-15',
    milkQuantity:  '1L',
    deliveryBoy:   'Amol Desai',
    deliveryTime:  '06:45 AM',
    email:         'nikhil@example.com',
    birthDate:     '1994-04-30',
   // action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 8,
    username:      'kavita_d',
    firstName:     'Kavita',
    lastName:      'Deshpande',
    isActive:      false,
    mobileNumber:  '9210987654',
    address:       'Sangli, Maharashtra',
    milkStartDate: '2024-06-01',
    milkEndDate:   '2024-12-31',
    milkQuantity:  '3L',
    deliveryBoy:   'Vijay Shinde',
    deliveryTime:  '07:15 AM',
    email:         'kavita@example.com',
    birthDate:     '1999-09-14',
  //  action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 9,
    username:      'vishal_n',
    firstName:     'Vishal',
    lastName:      'Nikam',
    isActive:      true,
    mobileNumber:  '9109876543',
    address:       'Latur, Maharashtra',
    milkStartDate: '2024-03-10',
    milkEndDate:   '2024-09-10',
    milkQuantity:  '2L',
    deliveryBoy:   'Raju Patil',
    deliveryTime:  '06:00 AM',
    email:         'vishal@example.com',
    birthDate:     '1992-01-08',
   // action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
  {
    id: 10,
    username:      'rutuja_w',
    firstName:     'Rutuja',
    lastName:      'Wagh',
    isActive:      false,
    mobileNumber:  '9098765432',
    address:       'Ahmednagar, Maharashtra',
    milkStartDate: '2024-07-01',
    milkEndDate:   '2025-01-01',
    milkQuantity:  '1.5L',
    deliveryBoy:   'Suresh Yadav',
    deliveryTime:  '07:00 AM',
    email:         'rutuja@example.com',
    birthDate:     '2000-06-18',
  //  action: [{ type: 'view' }, { type: 'edit' }, { type: 'delete' }, { type: 'toggleBTN' }],
  },
];

  const handleTableAction = (type, row) => {
  if (type === "toggleBTN") {
    // update isActive in your data
    setData((prev) =>
      prev.map((item) =>
        item.id === row.id ? { ...item, isActive: !item.isActive } : item
      )
    );
  }
  if (type === "edit")   { /* ... */ }
  if (type === "delete") { /* ... */ }
};

    useEffect(() => {
        fetch("https://dummyjson.com/users")
        .then((res) => res.json())
        .then((data) => {
          //  setUserList(data.users); 
            console.log("User List:", data.users);
        })
        .catch((err) => console.error(err));
    }, []);

    return (
      <div className="sectionWrapper">
       <CustemDatatable
          header={columns}
          tableItems={tableData}
          onActionClick={handleTableAction}
        ></CustemDatatable>
      </div>
        // <CTable  columnFilter columnSorter columns={columns} items={userlist} />
    )
}
export default Users;