import { useState } from "react";

function Contador() {
	const [valor, setValor] = useState(0);

	function handleClickAdd() {
		setValor(valor + 1);
	}
	function handleClickAdd2() {
		setValor(valor + 2);
	}
	function handleClickRemove() {
		setValor(valor - 1);
	}
	function handleClickRemove2() {
		setValor(valor - 2);
	}
	function handleClickReset() {
		setValor(0);
	}

	return (
		<>
			<div>Componente Contador</div>
			<p> O Valor é: {valor} </p>
			<button onClick={handleClickRemove2}> Remover 2 </button>
			<button onClick={handleClickRemove}> Remover 1 </button>
			<button onClick={handleClickReset}> Resetar o contador </button>
			<button onClick={handleClickAdd}> Adicionar 1 </button>
			<button onClick={handleClickAdd2}> Adicionar 2 </button>
		</>
	);
}

export default Contador;
