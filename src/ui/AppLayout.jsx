import { Outlet, useNavigation } from "react-router-dom";
import CartOverview from "../features/cart/CartOverview";
import Header from "./Header";
import Loading from "./Loaing";

export default function AppLayout() {
	const navigation = useNavigation();
	const isLoading = navigation.state === "loading";
	console.log(navigation);

	return (
		<div className="layout">
			{isLoading && <Loading />}

			<Header />
			<main>
				<Outlet />
			</main>
			<CartOverview />
		</div>
	);
}
