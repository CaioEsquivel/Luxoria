import './menu.css'



export const Menu = ({isOpen, SetIsOpen})=>{
    
    const menuToogle = ()=>{
        SetIsOpen(!isOpen)
        console.log(isOpen);
        
    }
    
    
    return(
    <>
        <div className={`menu-container ${isOpen ? "menu-container-open" : ""}`}>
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
            <button onClick={menuToogle}><i className="ri-close-line"></i></button>
        </div>
    </>
)}