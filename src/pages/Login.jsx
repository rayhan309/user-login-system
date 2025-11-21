import { use, useRef, useState } from "react";
import { AuthContext } from "../Context/Context/Context";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router";

const Login = () => {

  const { siginWithEmail, resetPassword } = use(AuthContext);

  const [passwordE, setPasswordE] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const emailRef = useRef();


  // login handle
  const handleSigin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    // sign in with email & password
    siginWithEmail(email, password)
      .then((result) => {
        console.log(result.user);
        e.target.reset();
        navigate(location.state || '/')
      })
      .catch((error) => {
        console.log(error);
        alert("error");
      });
  };

  // passwor handle
  const passwordHandle = (e) => {
    e.preventDefault();

    setPasswordE(!passwordE);
  };

  // reset passowrd
  const passworReseHandle = () => {
    //  console.log(emailRef.current.value)
    const email = emailRef.current.value;
    resetPassword(email)
    alert('reset')
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSigin}>
              <fieldset className="fieldset">
                {/* email */}
                <label className="label">Email</label>
                <input
                ref={emailRef}
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                />
                {/* password */}
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type={passwordE ? "text" : "password"}
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={passwordHandle}
                    className="btn btn-xs absolute right-5 top-2"
                  >
                    {passwordE ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                <p onClick={passworReseHandle} className="mt-1.5 underline hover:text-blue-500 cursor-pointer">
                  Forgot Password?
                </p>
                <div></div>
                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
