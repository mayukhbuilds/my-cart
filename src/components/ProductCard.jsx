import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function ProductCard({product}){
    const {cartStorage, setCartStorage}= useContext(CartContext);

    function handleClick(){
        const existingStorage= cartStorage.find(item => item.id===product.id);
        if(existingStorage){
            const updatedItem= cartStorage.map(item => item.id===product.id?
                {
                    ...item,
                    quantity: item.quantity+1
                }
                :
                item
            )
            setCartStorage(updatedItem);
        }
        else{
            setCartStorage(prev => [...prev, {...product, quantity: 1}]);
        }
    }

    return(
        <>
            <section className="product-card h-full">
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-5 h-full flex flex-col">
                    {
                        <div key={product.id} className="flex flex-col flex-1">
                            <div className="h-52 flex items-center justify-center mb-5 bg-gray-50 rounded-xl p-4">
                                <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply"/>
                            </div>
                            <p className="text-gray-800 font-semibold text-base leading-relaxed line-clamp-2 min-h-12 mb-3">{product.title}</p>
                            <p className="text-2xl font-bold text-indigo-700 mb-5">${product.price}</p>
                            <button
                            onClick={handleClick}
                            className="mt-auto w-full bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold py-3 rounded-xl transition-all duration-200">
                                Add To Cart
                            </button>
                        </div> 
                    }
                </div>
            </section>
        </>
    );
}
