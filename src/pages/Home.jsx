import { Link } from "react-router-dom";

export default function Home(){
    return (
        <>
            <section className="log-in min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-100 px-5">
                <div className="text-center">
                    <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-gray-900 mb-5">
                        Welcome
                    </h1>
                    <p className="text-lg sm:text-2xl text-gray-500 mb-8">
                        <i>To Our, Product-Catalogue</i>
                    </p>

                    <Link
                        to="/products"
                        className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        View Products
                    </Link>
                </div>
            </section>
        </>
    );
}
