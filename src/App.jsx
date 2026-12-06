import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import HomeIndex from './pages/home/HomeIndex'
import RootLayout from './components/layout/RootLayout'
import ErrorIndex from './components/common/ErrorIndex'
import ContactIndex from './pages/contact/ContactIndex'
import BlogIndex from './pages/blog/BlogIndex'
import ProductIndex from './pages/products/ProductIndex'
import ProductSingleIndex from './pages/products/single/ProductSingleIndex'
import CartIndex from './pages/cart/CartIndex'
import CheckoutIndex from './pages/checkout/CheckoutIndex'
import RegisterIndex from './pages/register/RegisterIndex'
import AccountIndex from './pages/account/AccountIndex'

const routes = createRoutesFromElements(
  <>
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path='/contact' element={<ContactIndex/>} />
      <Route path='/blog' element={<BlogIndex/>} />
      <Route path='/products' element={<ProductIndex/>} />
      <Route path='/products/:id' element={<ProductSingleIndex/>} />
      <Route path='/cart' element={<CartIndex/>} />
      <Route path='/checkout' element={<CheckoutIndex/>} />
      <Route path='/register' element={<RegisterIndex/>} />
      <Route path='/account' element={<AccountIndex/>} />
    </Route>
    <Route path="*" element={<ErrorIndex />} />
  </>
)

const router = createBrowserRouter(routes)

function App() {
  return <RouterProvider router={router} />
}

export default App
