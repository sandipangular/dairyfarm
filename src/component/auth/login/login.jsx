import InputElement from "../../common/input";
import Button from "../../common/button";
import "./login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CustemModal from "../../common/custemModal/custemModal";

const Login = () => {
  const navigate = useNavigate();
    const [loginForm, setLoginForm] = useState({
        username:"",
        password:""
    });

  const [confirmModalVisible, setconfirmModalVisible] = useState(false);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setLoginForm({
          ...loginForm,
          [name]: value
      });
    };
    const handleLoginformSubmit =(e) =>{
        e.preventDefault();
        console.log("setLoginForm",loginForm);
        if(loginForm.username === 'admin' && loginForm.password ==='Password'){
            setconfirmModalVisible(true);
           // navigate("/admin");
           localStorage.setItem("userDetails", JSON.stringify(loginForm));
        }
        else{
          alert("Invalid username or password");
        }
    }

    let SignUpFrom =() => {
      navigate('/signup')
    }

  return (
    <>
      <div className="loginWrapper">
        <div className="loginformwrapper">
          <div className="logintitle">
            <h1>Login</h1>
          </div>
          <form onSubmit={handleLoginformSubmit}>
            <InputElement
              type="text"
              id="username"
              name="username"
              floatingLabel="Username"
              placeholder="Username"
              className="form-control mb-4" 
              value={loginForm.username}            
              onChange={handleChange}
            />
            <InputElement
              type="password"
              id="password"
              name="password"
              floatingLabel="Password"
              placeholder="Password"
              className="form-control  mb-4"             
              onChange={handleChange}
              value={loginForm.password}
            />
            <Button
              type="submit"
              text="Login"
              className="btn btn-primary w-100"> </Button>    

              <p className="mt-4">Don't have an account ? <a onClick={SignUpFrom}>SignUp</a></p>
            </form>
        </div>
      </div>

      <CustemModal
        isOpen={confirmModalVisible}
        onClose={() => setconfirmModalVisible(false)}
        type= "success"
        message="You have successfully logged in."
        confirmText="OK"
        onConfirm={() => {
          navigate("/admin/dashboard");
          setconfirmModalVisible(false);
        }
      }
      />
    </>
  );
};
export default Login;
