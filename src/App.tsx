// hacer que el "olvide contraseña" funcione
// agregar un scaner de barras
// si ocurre un error al intentar obtener los productos o employees mostrar un mensaje descriptivo
// agregar un status a los employees
// paginacion para history

// root -> andres
// cambiar el dashboard del root

// owner
// estadisticas
// podra ver todas las ventas hechas en su empresa (si filtra por tiempo tendra, filtrar por todos los años, este año o sea meses, este mes y esta semana)
// podra ver cuales son las branches que mas producen (si filtra por tiempo tendra, filtrar por todos los años, este año o sea meses, este mes y esta semana)
// podra ver los productos que mas se venden y los que mas generan y filtrar en que branch se vende mas o menos (si filtra por tiempo tendra, filtrar por todos los años, este año o sea meses, este mes y esta semana)
// podra ver la comparacion entre branches de cual vende mas (si filtra por tiempo tendra, filtrar por todos los años, este año o sea meses, este mes y esta semana)
// podra ver que empleado vende mas y filtrar por branch (si filtra por tiempo tendra, filtrar por todos los años, este año o sea meses, este mes y esta semana)

// para el admin
// estadisticas

// Para cashier
// poder imprimir y enviar gmail

import { AuthContextProvider } from "./context/authContext/authContext.provider"
import { NavContextProvider } from "./context/nav-context/nav-context-provider"
import { AppRouterProvider } from "./routes/app-router-provider"

function App() {
  return (
    <>
      <AuthContextProvider>
        <NavContextProvider>
          <AppRouterProvider />
        </NavContextProvider>
      </AuthContextProvider>
    </>
  )
}

export default App