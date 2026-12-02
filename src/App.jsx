import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import HomeIndex from './pages/home/HomeIndex'
import RootLayout from './components/layout/RootLayout'

const routes = createRoutesFromElements(
  <Route element={<RootLayout />}>
    <Route index element={<HomeIndex />} />
  </Route>
)

const router = createBrowserRouter(routes)

function App() {
  return <RouterProvider router={router} />
}

export default App
