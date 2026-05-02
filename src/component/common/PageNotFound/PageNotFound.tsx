import { useNavigate } from "react-router-dom";
import "./PageNotFound.css";

const PageNotFound = () => {
    const navigate = useNavigate();
    const backToLogin =() =>{
        navigate("/login");
    }
    return (
        <>
            <div className="pageNotFoundContainer">
                <h1>404</h1>
                <p>Page Not Found</p>
                <a className="btn btn-primary" onClick={backToLogin}>Back To Login</a>
            </div>
        </>

    )
}
export default PageNotFound;