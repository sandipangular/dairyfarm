import { CFooter, CLink } from "@coreui/react";

const Footer = () =>{
    return <>
        <CFooter>
            <div>
                <CLink href="#">CoreUI</CLink>
                <span>&copy; 2026 creativeLabs.</span>
            </div>
            <div>
                <span>Powered by</span> 
                <CLink href="#">React learning</CLink>
            </div>
            </CFooter>
    </>
}
export default Footer;