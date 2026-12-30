import {useEffect, useState} from 'react';
import ProductCard from '../components/ProductCard';

export default function Products(){
    const [products, setProducts]= useState(
        {
            loading: true,
            error: null,
            items: null
        }
    );
    useEffect(() => {
        const controller= new AbortController();
        async function productsItem() {
            try{
                const response= await fetch('https://fakestoreapi.com/products', {
                    signal: controller.signal
                });
                if(!response.ok){
                    throw new Error(`HTTP Error: ${response.status}`);
                }
                const data= await response.json();
                setProducts(
                    {
                        loading: false,
                        error: null,
                        items: data
                    }
                )
            }catch(error){
                if(error.name!=='AbortError'){
                    setProducts(
                        {
                            loading: false,
                            error: error.message,
                            items: null
                        }
                    )
                }
            }
        }
        productsItem();

        return ()=> {
            controller.abort();
        }
    }, []);

    return(
        <>
            <section className='products max-w-7xl mx-auto px-4 sm:px-6 py-10'>
            {
                products.loading===true
                ?<h1 className="text-center text-xl font-semibold text-indigo-600 py-20">Loading...</h1>
                :
                products.error!==null
                ?<h3 className="text-center text-red-600 bg-red-50 rounded-xl p-5">{products.error}</h3>
                :
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {
                        products.items.map(product => (
                            <ProductCard key={product.id} product={product}/>
                        ))
                    }
                </div>
            }
            </section>
        </>
    );
}
