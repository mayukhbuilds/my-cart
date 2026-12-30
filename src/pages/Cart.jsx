import { CartContext } from "../context/CartContext";
import { useContext } from "react";

export default function Cart(){
    const {cartStorage, setCartStorage}= useContext(CartContext);
    const totalAmount= cartStorage.reduce((total, item) => {
        return total+(item.price*item.quantity);
    }, 0)

    function increaseQuantity(clickedId){
        setCartStorage(prevItem => prevItem.map(item => item.id===clickedId?
            {
                ...item, 
                quantity: item.quantity+1
            }
            :
            item
        )
        )
    } 

    function decreaseQuantity(clickedId){
        setCartStorage(prevItem => prevItem.map(item => item.id===clickedId?
            {
                ...item,
                quantity: item.quantity-1
            }
            :
            item
        ).filter(item => item.quantity>0)
    );
    }

    function removeItem(clickedId){
        const deletItem= cartStorage.filter(item => item.id!==clickedId);
        setCartStorage(deletItem);
    }

    return(
        <>
            <section className="cart-products max-w-5xl mx-auto px-4 sm:px-6 py-10">
                <div>
                    {
                        cartStorage.length===0
                        ?<h3 className="text-center text-xl font-semibold text-gray-500 bg-white border border-gray-200 rounded-2xl p-12 shadow-sm">No products are added yet.</h3>
                        :
                        <div className="space-y-5">
                            {
                                cartStorage.map(item => 
                                <div key={item.id} className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 flex flex-col sm:flex-row sm:items-center gap-5">
                                    <img src={item.image} alt={item.title} className="w-full sm:w-28 h-36 object-contain bg-gray-50 rounded-xl p-3"/>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-gray-800 font-semibold text-base sm:text-lg mb-2">{item.title}</p>
                                        <p className="text-indigo-700 font-bold text-lg">${item.price}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button 
                                        type="button"
                                        className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-indigo-100 text-gray-800 font-bold text-lg"
                                        onClick={() => decreaseQuantity(item.id)}>-</button>
                                        <p className="font-semibold text-gray-800 min-w-5 text-center">{item.quantity}</p>
                                        <button
                                        type="button"
                                        className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-indigo-100 text-gray-800 font-bold text-lg"
                                        onClick={() => increaseQuantity(item.id)}>+</button>
                                    </div>
                                    <div>
                                        <button type="button"
                                        className="text-sm font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
                                        onClick={() => removeItem(item.id)}>
                                            Remove 
                                        </button>
                                    </div>
                                </div>
                                )
                            }
                            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <p className="text-gray-700 font-semibold text-lg">
                                    Total amount: <span className="text-2xl font-bold text-indigo-700">${totalAmount.toFixed(2)}</span>
                                </p>
                            </div>
                        </div>
                    }
                </div>
            </section>
        </>
    );
}
