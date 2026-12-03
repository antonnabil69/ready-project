import React from 'react'
import { CartProvider, useCart } from 'react-use-cart'

function Cart() {

    const { items, updateItemQuantity, removeItem, cartTotal, totalItems, totalUniqueItems, emptyCart, isEmpty } = useCart();

    return(

        <div>
            {/* هحط هنا الديزاين بتاعي و الووب علي الايتمز loop items (map) */}
        </div>
    )
}



function AllCart() {


    return (


        <CartProvider>

            {/* <navbr>Here</navbr> */}

            <Cart></Cart>

        </CartProvider>
    )
}

export default AllCart