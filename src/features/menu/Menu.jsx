import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";
import MenuItem from "./MenuItem";

function Menu() {
	const menuList = useLoaderData();
	console.log(menuList);
	return (
		<ul>
			{menuList.map((pizza) => (
				<MenuItem pizza={pizza} key={pizza.id} />
			))}
		</ul>
	);
}

export async function menuLoader() {
	const menus = await getMenu();
	return menus;
}
export default Menu;
