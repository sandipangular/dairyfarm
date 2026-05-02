import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from "@coreui/react";
import "./custemModal.css";
const CustemModal = ({ isOpen, onClose, onConfirm, type, title, message, confirmText }) => {
  return (
    <>
      <CModal visible={isOpen} onClose={onClose}>
        
        <CModalHeader>
          {type === "success" && (
          <i className="icon-check-success icon-48"></i>
        )}
        {type === "warning" && (
          <i className="icon-warning icon-48"></i>
          
        )}
        <CModalTitle>{title}</CModalTitle>
        </CModalHeader>

        <CModalBody>{message}</CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={onConfirm}>
            {confirmText}
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  );
};
export default CustemModal;
