import { Outlet } from "react-router"
import Header from "./components/Header/Header"
import { ToastContainer } from "react-toastify"

const App = () => {
  return (
    <> 
      <ToastContainer />
      <Header />
      <Outlet />
    </>
  )
}

export default App