import { createBrowserRouter } from "react-router-dom";
import { ContactPage } from "../pages/ContactPage";
import { ShopPage } from "../pages/ShopPage";
import App from "../App";

export const Router = createBrowserRouter([

        {
        path: "/",
        element: <App />,
    },

    {
        path: "/shop",
        element: <ShopPage />,
    },

    {
        path: "/contact",
        element: <ContactPage />,
    },
]);