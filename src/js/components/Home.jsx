import React from "react";
import SecondsCounter from "./SecondsCounter";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import { isElementOfType } from "react-dom/test-utils";

//create your first component

const Home = ({ primerDigito,segundoDigito,tercerDigito,cuartoDigito,quintoDigito,sextoDigito }) => {

	const arrayDeCeros= [sextoDigito, quintoDigito, cuartoDigito, tercerDigito, segundoDigito, primerDigito]


	return (
		<div className="text-center fondo">


			<div className="container">
				{arrayDeCeros.map((elemento, index) => (<SecondsCounter key={index} valor={elemento} />))}
			</div>
		</div>
	);
};

export default Home;