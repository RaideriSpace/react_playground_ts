interface cardProps {
	titulo: string;
	texto: string;
  img: string;
	op?: number;
}

function Card(props: cardProps) {
	return (
		<>
			<h2> {props.titulo} </h2> { props.op ? (<p> Postagem numero: {props.op} </p>): " "}
			<p> {props.texto} </p>
      <img src={props.img} width="500px"/>
		</>
	);
}

export default Card;
