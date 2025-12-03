import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import SignUp from "../pages/SignUp";
import SignIn from "../pages/SignIn";

const router = () => createBrowserRouter([
        {
            path: '/',
            element: <MainLayout />,
            children: [
                {
                    path: '/home',
                    element: <MainLayout />
                }, 
                {
                    path: '/signup',
                    element: <SignUp />
                },
                {
                    path: '/signin',
                    element: <SignIn />
                }
            ]
        }
    ]);

export default router;