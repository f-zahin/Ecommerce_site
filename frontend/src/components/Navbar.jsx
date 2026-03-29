import React, { useState } from 'react'
import '../componentStyles/Navbar.css';
import { Link, useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import { Close, Menu, PersonAdd, ShoppingCart } from '@mui/icons-material';
import '../pageStyles/Search.css';
import { useSelector } from 'react-redux';

const Navbar = () => {
    const navigate =useNavigate();
    const [isSearchOpen,setIsSearchOpen]=useState(false);
    const [searchQuery,setSearchQuery]=useState('');
    const toggleSearch=()=>setIsSearchOpen(!isSearchOpen);

    const [isMenuOpen,setIsMenuOpen] = useState(false);
    const toggleMenu = ()=>{setIsMenuOpen(!isMenuOpen)};

    const  {isAuthentecated}=useSelector(state=>state.user);

    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        if(searchQuery.trim()){
            navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`)
        }else{
            navigate('/products')
        }
        setSearchQuery("");
    }

  return (
    <nav className="navbar">
        <div className="navbar-container">
            <div className="navbar-logo" onClick={()=>setIsMenuOpen(false)}>
                <Link to="/" > Shop Easy</Link>
            </div>
            <div className={`navbar-links ${isMenuOpen?"active":""}`}>
                <ul>
                    <li><Link to="/" onClick={()=>setIsMenuOpen(false)}>Home</Link></li>
                    <li><Link to="/products">Product</Link></li>
                    <li><Link to="/about-us">About Us</Link></li>
                    <li><Link to="/contact-us">Contact Us</Link></li>
                </ul>
            </div>

            <div className="navbar-icons">
                    { <div className="search-container">
                        <form action="" onSubmit={handleSearchSubmit}  className={`search-form ${isSearchOpen?'active':''}`}>
                            <input type='text' placeholder='search' className='search-input'
                            value={searchQuery}
                            onChange={(e)=>setSearchQuery(e.target.value)}
                            />
                            <button className="search-icon" type='button' onClick={toggleSearch}>
                                <SearchIcon fontSize='small' focusable="false"/>
                            </button>
                        </form>
                    </div> }

                    <div className="cart-container">
                        <Link to='/user/cart' >
                        <ShoppingCart  className='icon' />
                        <span className='cart-badge'>6</span>
                        </Link>
                    </div>
                    
                   {!isAuthentecated && (<Link to="/user/register" className='register-link'>
                        <PersonAdd className='icon' />
                    </Link>)}
                    
                    <div className="navbar-hamburger" onClick={toggleMenu}>
                        {isMenuOpen? <Close className='icon'/>:<Menu  className='icon'/>}
                        
                    </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
