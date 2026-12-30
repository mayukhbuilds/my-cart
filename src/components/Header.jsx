import { Link } from "react-router-dom";

export default function Header(){
    return (
        <>
            <header className="navbar sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <nav className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
                    <div className="logo-img">
                        <img src='' alt='myCart brand-logo' className="w-10 h-10 object-contain"/>
                    </div>
                    <div className="nav-links flex items-center gap-6 text-sm sm:text-base font-semibold text-gray-700">
                        <Link className="hover:text-indigo-600 transition-colors" to='/'>Home</Link>
                        <Link className="hover:text-indigo-600 transition-colors" to='/products'>Products</Link>
                        <Link className="hover:text-indigo-600 transition-colors" to='/cart'>Cart</Link>
                    </div>
                </nav>
            </header>
        </>
    );
}
