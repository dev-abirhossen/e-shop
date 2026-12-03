import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import HomeIndex from './pages/home/HomeIndex'
import RootLayout from './components/layout/RootLayout'
import ErrorIndex from './components/common/ErrorIndex'
import ContactIndex from './pages/contact/ContactIndex'
import BlogIndex from './pages/blog/BlogIndex'

const routes = createRoutesFromElements(
  <>
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path='/contact' element={<ContactIndex/>} />
      <Route path='/blog' element={<BlogIndex/>} />
    </Route>
    <Route path="*" element={<ErrorIndex />} />
  </>
)

const router = createBrowserRouter(routes)

function App() {
  return <RouterProvider router={router} />
}

export default App
