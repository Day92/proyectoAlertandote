export async function obtenerPersonajes() {
	const response = await fetch("https://rickandmortyapi.com/api/character");
	const data = await response.json();
	return data;
}

export async function obtenerDetalle(id) {
	const response = await fetch(
		`https://rickandmortyapi.com/api/character/${id}`
	);
	const data = await response.json();
	return data;
}
