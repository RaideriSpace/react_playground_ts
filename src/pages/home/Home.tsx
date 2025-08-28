import { useState } from "react";
import Card from "../card/Card";
import Contador from "../contador/Contador";
import Tarefa from "../tarefa/Tarefa";

function Home() {
	const [showCard, setShowCard] = useState(false);
	const [showContador, setShowContador] = useState(false);
	const [showTarefa, setShowTarefa] = useState(false);

	return (
		<>
			<h1>Componente Home</h1>
			<button onClick={() => setShowCard(!showCard)}> Exibir o Card </button>

			<button onClick={() => setShowContador(!showContador)}> Exibir o Contador </button>

			<button onClick={() => setShowTarefa(!showTarefa)}> Exibir a Tarefa </button>

			{showCard ? (
				<>
					<Card titulo="Bem vindo!" texto="Espero ganhar um 3!" img="https://i.imgur.com/LHhsUzR.jpeg" />
					<Card
						titulo="Foto 2!"
						texto="Veja esta foto muito legal!"
						op={1}
						img="https://marketplace.canva.com/8-1Kc/MAGoQJ8-1Kc/1/tl/canva-ginger-cat-with-paws-raised-in-air-MAGoQJ8-1Kc.jpg"
					/>
				</>
			) : (
				" "
			)}

			{showContador ? <Contador /> : ""}

			{showTarefa ? <Tarefa /> : ""}
		</>
	);
}

export default Home;
