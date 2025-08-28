import React, { useRef, useState } from "react";
import Home from "../home/Home";

function Login() {
	const [isLogged, setIsLogged] = useState(false);
	const inputEmail = useRef<HTMLInputElement>(null);
	const inputSenha = useRef<HTMLInputElement>(null);

	function validar(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const email = inputEmail.current?.value || "";
		const senha = inputSenha.current?.value || "";

		if (email.trim() !== "" && senha.trim() !== "") {
			setIsLogged(true);
		} else {
			alert("Por favor, preencha todos os campos.");
		}
	}

	return (
		<>
			{isLogged ? (
				<>
					<button onClick={() => setIsLogged(false)}> Loggout </button>
					<Home />
				</>
			) : (
				<form onSubmit={validar}>
					<fieldset>
						<legend>Login</legend>
						<input ref={inputEmail} type="email" placeholder="E-mail" />
						<br />
						<input ref={inputSenha} type="password" placeholder="Senha" />
					</fieldset>
					<button type="submit">Entrar</button>
				</form>
			)}
		</>
	);
}

export default Login;
