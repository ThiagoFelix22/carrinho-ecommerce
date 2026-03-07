import { createBrowserRouter, RouterProvider } from 'react-router-dom'

//  pagina de rotas
import { Layout } from './components/layout'
import Home from './pages/home'
import Carrinho from './pages/cart'
import { Detail } from './pages/detail'
const router = createBrowserRouter([
  {
    element: <Layout />,
     children: [
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/carrinho',
        element: <Carrinho />
    },
    {
     path: '/detail/:id',
     element: <Detail />
    }
   
    ]
  }
])

export { router }