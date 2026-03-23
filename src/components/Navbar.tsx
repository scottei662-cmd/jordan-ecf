import { Link } from "react-router-dom";
import { UserRound,ShoppingCart } from 'lucide-react';

export const Navbar = () => {
    return(
        <>
            <div className="flex justify-between items-center border-b" >

                <div className="border-r py-4 px-8">
                    <Link to="" > <img src="logo.png" alt="" /> </Link> 
                </div>

                <nav className="flex gap-8 items-center py-4 px-8">
                    <Link to="/" className="bg-black  py-2 px-6 rounded-full text-white">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                <div className="flex items-center gap-6 border-l py-4 px-8">
                    <UserRound />
                    <ShoppingCart />
                </div>
            </div>
        </>
    )
}

export default Navbar