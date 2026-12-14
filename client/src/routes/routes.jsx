import {createBrowserRouter} from "react-router"
import Pesquisa from "../pages/home/index.jsx"


const router = createBrowserRouter([
    {
        path: '/',
        element: <Pesquisa />
    },
      {
    basename: "/Alterar-Dados"
  }
])


export default router