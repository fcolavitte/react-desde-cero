import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function Encuesta() {
  const [paso, setPaso] = useState(0); // qué pregunta estamos viendo
  const [respuestas, setRespuestas] = useState({});
  // respuestas = { 0: true, 1: false, 2: true, ... }

  const [pregunta, setPregunta] = useState({
	  0:"¿Te gusta programar?",
	  1:"¿Usaste React antes?",
      2:"¿Entendiste cómo funciona useState?",
      3:"¿Hiciste los ejercicios anteriores?",
      4:"¿Te parece útil este curso?"
  });

  // Tu código acá
  return (
  <>
	<p>Pregunta número {paso}</p>
	<p>{pregunta[paso]}</p>
	<div id="horizontal">
		<button
		type="button"
		className="counter"
		onClick={() => {
			setPaso((paso) => paso + 1);
			if (paso>=4){
				setPaso(4);
			} else {
				setRespuestas([...respuestas, { id: paso, valor: true }]);
			}
		}}
		>
		Sí
		</button>
		<button
		type="button"
		className="counter"
		onClick={() => {
			setPaso((paso) => paso + 1);
			if (paso>=4){
				setPaso(4);
			} else {
				setRespuestas([...respuestas, { id: paso, valor: false }]);
			}
		}}
		>
		No
		</button>
	</div>
    <button
	  type="button"
	  className="counter"
	  onClick={() => {
	  	setPaso((paso) => paso - 1);
	  	if (paso<=0){
	  		setPaso(0);
	  	}
	  }}
    >
      Pregunta anterior
    </button>
  </>
  )
}


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
	    <Encuesta />
      </section>

    </>
  )
}

export default App
