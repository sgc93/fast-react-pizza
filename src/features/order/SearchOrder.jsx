import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchOrder() {
	const [query, setQuery] = useState("");
	const navigateTo = useNavigate();

	function handleSubmit(e) {
		e.preventDefault();
		navigateTo(`/order/:${query}`);
		setQuery("");
	}

	return (
		<form onSubmit={handleSubmit}>
			<input
				type="text"
				placeholder="search orders ..."
				value={query}
				onChange={(e) => setQuery(e.target.value)}
			/>
		</form>
	);
}
