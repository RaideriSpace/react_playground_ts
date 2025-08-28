import { useEffect, useState } from "react";

function Tarefa() {
	const [completed, setCompleted] = useState(false);
	const [tarefa, setTarefa] = useState("");

	useEffect(() => {
		completed ? setTarefa("Parabéns! Você concluiu a tarefa!") : setTarefa("");
	}, [completed]);

	return (
		<>
			<h1> Componente Tarefa </h1>
			<h3> {tarefa} </h3>
			<button onClick={() => setCompleted(!completed)}> {completed ? "Desfazer" : "Concluir"} </button>
		</>
	);
}

export default Tarefa;
