import { ContextualCircularMenu } from './components/circular-menu/organisms'

/**
 * Nombres definidos por la aplicación consumidora.
 */
const nameButton = [
  'Inicio',
  'Estudio',
  'Proyectos',
  'Servicios',
  'Archivo',
  'Contacto',
]

/**
 * Colores definidos por la aplicación consumidora.
 * Cada posición corresponde al nombre situado en el mismo índice.
 */
const buttonColors = [
  '#ff633f',
  '#f6c445',
  '#7686ff',
  '#6ccf9b',
  '#e58cff',
  '#ff8e7a',
]

/**
 * Renderiza la aplicación de ejemplo y registra el organismo contextual.
 *
 * @export
 * @return {*} Aplicación React.
 */
function App() {
  return (
    <ContextualCircularMenu
      nameButton={nameButton}
      buttonColors={buttonColors}
    />
  )
}

export default App
