import { createBrowserRouter } from "react-router"; // MÜTLƏQ react-router-dom olmalıdır
import Layout from "./layout";
import HomePage from "./features/pages/Home";
import ShopPage from "./features/pages/Shop";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,  
        children: [
            {
                index: true,  
                element: <HomePage />
            },
            {
                path: "about",
                element: <div>About Page</div>
            },
            {
                path: "shop",
                element: <ShopPage />
            },
        ]
    },
]);