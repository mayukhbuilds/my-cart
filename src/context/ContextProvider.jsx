import { CartContext } from "./CartContext";
import { useState, useEffect } from "react";
function Provider({children}){
    const [cartStorage, setCartStorage]= useState( () => {
        const getData= localStorage.getItem('shopping-cart');
        if(!getData){
            return [];
        }
        try{
            return JSON.parse(getData);
        }catch{
            return [];
        }
    });
    useEffect( ()=> {
        localStorage.setItem('shopping-cart', JSON.stringify(cartStorage));
    }, [cartStorage]);
    return(
        <>
            <CartContext.Provider value={{cartStorage, setCartStorage}}>
                {children}
            </CartContext.Provider>
        </>
    );
}
export default Provider;  