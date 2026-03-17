import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Boton from './components/Boton'
import  InputText from './components/InputText'

function App() {
  const [count, setCount] = useState(0)

  const[numero1, setNumero1] = useState(0);
  const[numero2, setNumero2] = useState(0);
  const[resultado, setResultado] = useState(0);

  const sumar = ()=>{
    let sumatoria = numero1 + numero2;
    setResultado(sumatoria);
  }

    
  const restar = ()=>{
    let restar = numero1 - numero2;
    setResultado(restar);
  }

  const multiplicar = ()=>{
    let multiplicacion = numero1 * numero2;
    setResultado(multiplicacion);
  }

  
  const dividir = ()=>{
    if (numero1 == 0 || numero2 == 0){
      alert('No se puede dividir entre 0');
      setNumero1(0)
      setNumero2(0)
      return;
    }
    let dividir = numero1 / numero2;
    setResultado(dividir);
  }

  const[tarea, setTarea] = useState("")
  const[tareas, setTareas] = useState([])

  const agregarTarea = () => {
    if (tarea.trim() !== "") {
      setTareas([...tareas, tarea]);
      setTarea("");
    }
  }

  return (
    <>
      <div className='calculadora'>

      <h1>Calculadora
      </h1>
      <InputText 
      label= "Ingrese numero 1"
      placeholder="Ingrese numero 1" 
      value={numero1}
      onChange={(e) => setNumero1(Number(e.target.value))}
      type="number"/>

      <InputText 
      label= "Ingrese numero 2" 
      placeholder="Ingrese numero 2" 
      value={numero2}
      onChange={(e) => setNumero2(Number(e.target.value))}
      type="number"/>

      <div className="botones">
      <Boton
      label="Sumar" 
      onClick={sumar}/>
      
      <Boton 
      label="Restar" 
      onClick={restar}/>

      <Boton 
      label="Multiplicar" 
      onClick={multiplicar}/>

      <Boton 
      label="Dividir" 
      onClick={dividir}/>
    </div>
      <h2>Resultado: {resultado}</h2>
  
  </div>
        <InputText
        label="Ingrese tarea"
        placeholder="Ingrese tarea"
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        type="text"
      />
 
      <Boton label="Agregar tarea" onClick={agregarTarea}/>

               <h2>Lista de tareas:</h2>
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea}</li>
        ))}
      </ul>
      </>
      
  )
}

export default App
