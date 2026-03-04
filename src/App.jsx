import { useState, useEffect } from 'react'
import LinkedList from './structures/LinkedList'
import DoublyLinkedList from './structures/DoublyLinkedList'
import CircularList from './structures/CircularList'
import CircularDoublyList from './structures/CircularDoublyList'

function App() {

  const [pacientes] = useState(new LinkedList())
  const [historial] = useState(new DoublyLinkedList())
  const [medicos] = useState(new CircularList())
  const [comite] = useState(new CircularDoublyList())

  const [render, setRender] = useState(false)

  // Cargar datos iniciales
  useEffect(() => {
    pacientes.append("Juan")
    pacientes.append("Maria")
    pacientes.append("Carlos")

    medicos.append("Dr. House")
    medicos.append("Dr. Strange")
    medicos.append("Dr. Who")

    comite.append("Director")
    comite.append("Subdirector")
    comite.append("Administrador")

    setRender(r => !r)
  }, [])

  // Rotación automática cada 10 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      medicos.next()
      setRender(r => !r)
    }, 10000)

    return () => clearInterval(timer)
  }, [])

  const atenderPaciente = () => {
    const paciente = pacientes.removeFirst()
    if (paciente) {
      historial.append(paciente)
      setRender(r => !r)
    }
  }

  return (
    <>
      <h1>Sistema Clínica</h1>

      <h2>Pacientes en espera</h2>
      <p>Total: {pacientes.size()}</p>
      <button onClick={atenderPaciente}>Atender paciente</button>

      <h2>Historial</h2>
      <p>Total atendidos: {historial.size()}</p>

      <h2>Médico actual</h2>
      <p>{medicos.getCurrent()}</p>

      <h2>Comité</h2>
      <p>Actual: {comite.getCurrent()}</p>
      <button onClick={() => { comite.next(); setRender(r => !r) }}>
        Siguiente
      </button>
      <button onClick={() => { comite.previous(); setRender(r => !r) }}>
        Anterior
      </button>
    </>
  )
}

export default App
