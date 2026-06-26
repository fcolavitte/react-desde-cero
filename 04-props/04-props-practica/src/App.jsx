import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function Perfil({nombre, edad, profesion, disponible=true}){
	let estado = "disponible";
	if (!disponible) {
		estado = "ocupado";
	}
	return (
	<>
		<h1>😜​</h1>
		<h2>{nombre}</h2>
		<h3>{edad} años</h3>
		<h3>{profesion}</h3>
		<h2>{estado}</h2>
	</>
	)
}

function ListaPerfiles ({children}){
	return (
	<>
		<div>
		{children}
		</div>
	</>
	)
}


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
		<ListaPerfiles>
			<Perfil nombre="Pepe" edad={28} profesion="ingeniero"/>
			<Perfil nombre="Pepe" edad={28} profesion="ingeniero"/>
			<Perfil nombre="Pepe" edad={28} profesion="ingeniero"/>
		</ListaPerfiles>
      </section>
    </>
  );
}

export default App
