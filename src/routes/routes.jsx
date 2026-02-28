import { createBrowserRouter } from "react-router";
import Homepage from "../pages/Home/Homepage/Homepage";
import SignupPage from "../pages/SignupPage/SignupPage";
import RootLayout from "../layouts/rootLayout";
import UserDashboard from "../pages/UserDashboard/UserDashboard/UserDashboard";




export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Homepage
            },
            {
                path: "/signup",
                Component: SignupPage

            },
            {
                path: "/dashboard",
                Component: UserDashboard
            }
        ]
    }
]);