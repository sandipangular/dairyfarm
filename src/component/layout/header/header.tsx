import { CCollapse, CContainer, CDropdown, CDropdownItem, CDropdownMenu, CDropdownToggle, CHeader, CHeaderBrand, CHeaderNav, CHeaderToggler, CNavItem, CNavLink } from "@coreui/react";
import {useEffect, useState} from "react";
import "./header.css";
import CustemModal from "../../common/custemModal/custemModal";
import { useNavigate } from "react-router";

const Header = () =>{
    const navigate = useNavigate();
    const [visible, setVisible] = useState(true);
    const [confirmModalVisible, setconfirmModalVisible] = useState(false);

    const getUserDatils =localStorage.getItem("userDetails");
    const Username =getUserDatils ? JSON.parse(getUserDatils).username : "My Profile";
 
    const handleLogout = () => {
      setconfirmModalVisible(true);
  };

    return <>
    <CHeader>
      <CContainer fluid>
        <CHeaderBrand href="#">Header</CHeaderBrand>
        <CHeaderToggler onClick={() => setVisible(!visible)} />
        <CCollapse className="header-collapse" visible={visible}>
          <CHeaderNav>
            <CNavItem>
              <CNavLink href="#" active>
                <i className="icon-home"></i>
              </CNavLink>
            </CNavItem>           
             <CNavItem>
              <CNavLink href="#"><i className="icon-notifications"></i></CNavLink>
            </CNavItem>
             <CNavItem>
              <CNavLink href="#" onClick={handleLogout}><i className="icon-logout"></i></CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" className="_userDropdown">
              <CDropdownToggle color="secondary">
                <i className="icon-account-user"></i>
                {Username}
                </CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#"><i className="icon-account-user"></i>My Profile</CDropdownItem>
                <CDropdownItem href="#"><i className="icon-dark-mode"></i> Dark Theme</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          </CHeaderNav>          
        </CCollapse>
      </CContainer>
    </CHeader>

    <CustemModal
        isOpen={confirmModalVisible}
        onClose={() => setconfirmModalVisible(false)}

        type= "warning"
        message="Are you sure you want to logout?"
        confirmText="Logout"

        onConfirm={() => {
          navigate("/login");
          setconfirmModalVisible(false);
        }}
      />
  </>
}
export default Header;