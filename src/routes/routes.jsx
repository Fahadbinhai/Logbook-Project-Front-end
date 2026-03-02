import { createBrowserRouter } from "react-router";
import Homepage from "../pages/Home/Homepage/Homepage";
import SignupPage from "../pages/SignupPage/SignupPage";
import RootLayout from "../layouts/rootLayout";
import UserDashboard from "../pages/UserDashboard/UserDashboard/UserDashboard";
import MessList from "../pages/MessList/MessList/MessList";
import MonthViewCards from "../pages/MonthViewCards/MonthViewCards/MonthViewCards";
import CreateLogBook from "../pages/CreateLogBook/CreateLogBook/CreateLogBook";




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
            },
            {
                path: "/logbooks",
                Component: MessList
            },
            {
                path: "/months",
                Component: MonthViewCards
            },
            {
                path: "/createlogbook",
                Component: CreateLogBook
            }
        ]
    }
]);