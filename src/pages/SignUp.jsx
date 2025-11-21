import { sendEmailVerification, updateProfile } from "firebase/auth";
import { AuthContext } from "../Context/Context/Context";
import { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const SignUp = () => {

  const { createUser } = useContext(AuthContext);

  const [passwordE, setPasswordE] = useState(false)
  const [error, seterror] = useState('')

  const handleSignup = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    // regular check 
    const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

    if(!emailRegex.test(email)){
      seterror("Please Valided Email!")
      return;
    }

    if(!passwordRegex.test(password)){
      seterror('Please Vaided Password')
      return;
    }

    // sign up with email & password
    createUser(email, password)
      .then((result) => {
        console.log(result.user);

        // update user profile
        updateProfile(result.user, { displayName: name, photoURL: photo })
          .then((profile) => {
            console.log(profile);
          })
          .catch((error) => {
            alert("profile update error", error);
          });

        // user email verification
        sendEmailVerification(result.user)
          .then(() => {
            alert("Please chek your email!");
          })
          .catch((error) => {
            alert("verification", error);
          });

        // reset form
        e.target.reset();
      })

      // error catch
      .catch((error) => {
        console.log(error.message);
      });
  };

  // passwor handle
  const passwordHandle = e => {
    e.preventDefault()

    setPasswordE(!passwordE)
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">SignUp now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSignup}>
              <fieldset className="fieldset">
                {/* name */}
                <label className="label">Name</label>
                <input
                  name="name"
                  type="text"
                  className="input"
                  placeholder="Name"
                />
                {/* photo */}
                <label className="label">Name</label>
                <input
                  name="photo"
                  type="text"
                  className="input"
                  placeholder="photo"
                />
                {/* email */}
                <label className="label">Email</label>
                <input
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
                  <button onClick={passwordHandle} className="btn btn-xs absolute right-5 top-2">{passwordE ? <FaEyeSlash /> : <FaEye />}</button>
                </div>
                <p className="text-red-500">{error}</p>
                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
