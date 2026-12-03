// import { useContext } from "react";
// import { apiValue } from "./Data/AllData";

import { CartProvider } from "react-use-cart";

function App() {

  // const data = useContext(apiValue);
  // ده شعان لو عاوز اشتخدم ال api في المكان ده 

  return (
    <CartProvider>
      Test ... 
      Ooh
    </CartProvider>
  );
}

export default App;
