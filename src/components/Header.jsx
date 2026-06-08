import './header.css'
import { Menu } from '../header-components/Menu'
import { useState, useEffect } from 'react'


export const Header = ()=>{
    
    const [isOpen, SetIsOpen] = useState(false)
    const menuToogle = ()=>{
        SetIsOpen(!isOpen)
        console.log(isOpen);
        
    }

    useEffect(()=>{
        document.body.style.overflow = isOpen ? 'hidden' : ''

        return()=>{
        document.body.style.overflow = ''

        }
    },[isOpen])
    
    return(
        <>
        
            <div className="top-announcement">
                <div className="announcement-container">
                    <i className="ri-arrow-left-s-line"></i>
                    <span>frete cortesia e amostras exclusivas em todos os pedidos</span>
                    <i className="ri-arrow-right-s-line"></i>
                </div>
            </div>
        <header>
            <div className="top-header">
                <div className="header-local">
                    <i className="ri-map-pin-line"></i>
                    <span>Enviar para: <a href="#">São Paulo, SP</a></span>
                    <button onClick={menuToogle}><i className="ri-menu-line"></i></button>
                </div>
                <div className="header-logo">
                    <h1>LUXORIA</h1>
                    <h3>PARIS</h3>
                </div>
                <div className="header-function">
                    <button>
                        <div className="header-search"><i className="ri-search-line"></i> <span>Buscar</span></div>
                    </button>
                    <button>
                        <div className="header-account"><i className="ri-user-3-line"></i> <span>Minha Conta</span></div>
                    </button>
                    <button>
                        <div className="header-bag">
                            <i className="ri-shopping-bag-4-line"></i>
                            <span>3</span>
                        </div>
                    </button>
                    
                    
                </div>
            </div>
            <div className="bottom-header">
                <nav>
                    <a href="#">novo</a>
                    <a href="#">perfumes</a>
                    <a href="#">beleza</a>
                    <a href="#">joias & relógios</a>
                    <a href="#">moda</a>
                    <a href="#">casa</a>
                    <a href="#">exclusivo</a>
                    <a href="#">sobre</a>
                </nav>
            </div>
            <Menu isOpen={isOpen} SetIsOpen={SetIsOpen}/>
        </header>
    </>
)}