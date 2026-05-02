import InputElement from "../../common/input";
import Button from "../../common/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CustemModal from "../../common/custemModal/custemModal";

import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import firebaseConfig from '../../../firebase/config';

const Signup = () => {
    const auth = getAuth(firebaseConfig);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password , setPassword] = useState("");

    const signupUser = () => {
        createUserWithEmailAndPassword(auth, email, password).then((value) => alert('Success'))
    }

    // const [loginForm, setLoginForm] = useState({
    //     username:"",
    //     password:""
    // });



    const BackToLogin = () => {
        navigate('/login');
    }


  const [confirmModalVisible, setconfirmModalVisible] = useState(false);

    // const handleChange = (e) => {
    //   const { name, value } = e.target;
    //   setLoginForm({
    //       ...loginForm,
    //       [name]: value
    //   });
    // };
    // const handleLoginformSubmit =(e) =>{
    //     e.preventDefault();
    //     console.log("setLoginForm",loginForm);
    //     if(loginForm.username === 'admin' && loginForm.password ==='Password'){
    //         setconfirmModalVisible(true);
    //        // navigate("/admin");
    //        localStorage.setItem("userDetails", JSON.stringify(loginForm));
    //     }
    //     else{
    //       alert("Invalid username or password");
    //     }
    // }


         return (
            <>
              <div className="loginWrapper">
                <div className="loginformwrapper">
                  <div className="logintitle">
                    <h1>SignUp</h1>
                  </div>
                  {/* onSubmit={handleLoginformSubmit} */}
                  <form >
                    <InputElement
                      type="text"
                      id="email"
                      name="email"
                      floatingLabel="Email Id"
                      placeholder="Email Id"
                      className="form-control mb-4" 
                      onChange={ e => setEmail(e.target.value) }
                      value={email}
                    />
                    <InputElement
                      type="password"
                      id="password"
                      name="password"
                      floatingLabel="Password"
                      placeholder="Password"
                      className="form-control  mb-4"  
                      onChange={ e => setPassword(e.target.value) }
                       value={password}
                    />
                    <Button
                      type="submit"
                      text="Create an account" onClick={signupUser}
                      className="btn btn-primary w-100"> </Button>    
        
                    <a className="mt-4" onClick={BackToLogin}>Login</a>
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

    )
}
export default Signup;