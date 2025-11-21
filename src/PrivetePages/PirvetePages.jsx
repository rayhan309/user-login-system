import { use } from "react";
import { AuthContext } from "../Context/Context/Context";
import { Navigate, useLocation } from "react-router";

const PirvetePages = ({children}) => {

    const {user, loading} = use(AuthContext)

     const location = useLocation()
    //  console.log(location)

    if(loading) {
        return <span className="loading loading-spinner text-error"></span>;
    }

    else if(user) {
        return children;
    }

    return <Navigate state={location?.pathname} to='/sigin'></Navigate>
};

export default PirvetePages;