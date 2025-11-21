import Navber from '../components/Navber';
import { Outlet } from 'react-router';

const RootLayout = () => {
    return (
        <div>
            <Navber />
            <Outlet />
        </div>
    );
};

export default RootLayout;