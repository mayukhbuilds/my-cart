import {BrowserRouter, Routes, Route} from 'react-router-dom';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import Layout from './components/Layout';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Provider from './context/ContextProvider';
export default function App(){
  return(
    <>
      <BrowserRouter>
        <Provider>
        <Routes>

          <Route path='/' element={<Home/>}>Home</Route>
          <Route element={<Layout/>}>
            <Route path='/products' element={<Products/>}>Products</Route>
            <Route path='/cart' element={<Cart/>}>Cart</Route>
          </Route>

          <Route path='*' element={<NotFound/>} />

        </Routes>
        </Provider>
      </BrowserRouter>
    </>
  );
}