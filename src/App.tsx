// si ocurre un error al intentar obtener los productos o employees mostrar un mensaje descriptivo
// agregar un status a los employees
// paginacion para history
// si al intentar comprar el stock es 0 no puede comprar

// owner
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