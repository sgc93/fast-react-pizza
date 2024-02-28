import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";

function Menu() {
	const menuList = useLoaderData();
	console.log(menuList);
	return <h1>Menu</h1>;
}

export async function menuLoader() {
	const menus = await getMenu();
	return menus;
}
export default Menu;
