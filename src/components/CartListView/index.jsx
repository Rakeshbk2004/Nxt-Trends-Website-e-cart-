import CartItem from '../CartItem'
import CartContext from '../../Context/CartContext'
import {use} from 'react'
import './index.css'

const CartListView = () => {
  const value = use(CartContext)
  const {cartList} = value

  return (
    <ul className="cart-list">
      {cartList.map(eachCartItem => (
        <CartItem key={eachCartItem.id} cartItemDetails={eachCartItem} />
      ))}
    </ul>
  )
}

export default CartListView
