import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Cart from "./features/cart/Cart";
import Menu, { menuLoader } from "./features/menu/Menu";
import CreateOrder, { createOrderAction } from "./features/order/CreateOrder";
import Order, { orderLoader } from "./features/order/Order";
import "./index.css";
import AppLayout from "./ui/AppLayout";
import Error from "./ui/Error";
import Home from "./ui/Home";

const router = createBrowserRouter([
	{
		element: <AppLayout />,
		errorElement: <Error />,
		children: [
			{
				path: "/",
				element: <Home />,
			},
			{
				path: "/error",
				element: <Error />,
			},
			{
				path: "/menu",
				element: <Menu />,
				loader: menuLoader,
				errorElement: <Error />,
			},
			{
				path: "/order/new",
				element: <CreateOrder />,
				action: createOrderAction,
			},
			{
				path: "/order/:orderId",
				element: <Order />,
				loader: orderLoader,
				errorElement: <Error />,
			},
			{
				path: "/cart",
				element: <Cart />,
			},
		],
	},
]);

export default function App() {
	return <RouterProvider router={router} />;
}
