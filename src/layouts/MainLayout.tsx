import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { useEffect } from "react";

const MainLayout = () => {
    const currentPathName = useLocation().pathname;
    useEffect(() => {
        document.title = "MediCare";
        
    }, [currentPathName]);
    return (
        <div className="">
            {
                (currentPathName !== '/signup') && (currentPathName !== '/signin') ? <NavBar /> : null
            }
            <Outlet />
            {
                (currentPathName !== '/signup') && (currentPathName !== '/signin') ? <Footer /> : null
            }
        </div>
    );
}
export default MainLayout;