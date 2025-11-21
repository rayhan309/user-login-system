import { createBrowserRouter } from "react-router";
import RootLayout from "../root/RootLayout";
import Home from "../pages/Home";
import SignUp from "../pages/SignUp";
import Login from "../pages/Login";
import PirvetePages from "../PrivetePages/PirvetePages";
import User from "../pages/User";
import Dashbord from "../pages/Dashbord";

export const route = createBrowserRouter ([
    {
        path: '/',
        Component: RootLayout,
        children: [
            {index: true, Component: Home},
            {path: '/signup', Component: SignUp},
            {path: '/sigin', Component: Login},
            {path: '/user', element: <PirvetePages><User></User></PirvetePages>},
            {path: '/dashbord', element: <PirvetePages><Dashbord></Dashbord></PirvetePages>}
        ]
    }
]);