import {BrowserRouter, Route, Routes} from 'react-router'
import {useState} from 'react'
import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import Cart from './components/Cart'
import ProtectedRoute from './components/ProtectedRoute'
import ProductItemDetails from './components/ProductItemDetails'
import NotFound from './components/NotFound'
import CartContext from './Context/CartContext'

import './App.css'

const App = () => {
  const [cartList, setCartList] = useState([])

  // ✅ FIXED addCartItem (No duplicate cards)
  const addCartItem = product => {
    setCartList(prevCartList => {
      const existingItem = prevCartList.find(item => item.id === product.id)

      if (existingItem) {
        return prevCartList.map(item =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + product.quantity,
              }
            : item,
        )
      }

      return [
        ...prevCartList,
        {
          ...product,
          quantity: product.quantity, // ✅ use passed quantity
        },
      ]
    })
  }

  const removeCartItem = id => {
    setCartList(prevList => prevList.filter(eachItem => eachItem.id !== id))
  }

  const increaseQuantity = id => {
    setCartList(prev =>
      prev.map(item =>
        item.id === id ? {...item, quantity: item.quantity + 1} : item,
      ),
    )
  }

  const decreaseQuantity = id => {
    setCartList(prev =>
      prev
        .map(item =>
          item.id === id ? {...item, quantity: item.quantity - 1} : item,
        )
        .filter(item => item.quantity > 0),
    )
  }

  return (
    <BrowserRouter>
      <CartContext.Provider
        value={{
          cartList,
          addCartItem,
          removeCartItem,
          increaseQuantity,
          decreaseQuantity,
        }}
      >
        <Routes>
          <Route path="/login" element={<LoginForm />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <Products />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/:id"
            element={
              <ProtectedRoute>
                <ProductItemDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </CartContext.Provider>
    </BrowserRouter>
  )
}

export default App
