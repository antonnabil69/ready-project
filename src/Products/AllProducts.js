import React from 'react'
import { CartProvider, useCart } from 'react-use-cart'

function Page() {
    const { addItem } = useCart
}


export default function AllProducts() {
    return (
        <CartProvider>
            {/* <navbar>Here</navbar> */}
            <Page></Page>
        </CartProvider>
    )
}
