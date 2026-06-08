import './footer.css'

export const Footer = ()=>{

    return(
        <footer>

            <div className="newsletterContainer">
                <div className="newsletterContent">
                    <h3>Receba novidades exclusivas</h3>
                    <span>Seja a primeira pessoa a saber sobre lançamentos e experiências exclusivas</span>
                </div>
                <div className="newsletterInput">
                    <input type="text" placeholder='Seu melhor e-mail' />
                    <button>Inscrever-se</button>
                </div>

            </div>
            <div className="socialmediaContainer">
                <i class="ri-instagram-line"></i>
                <i class="ri-facebook-fill"></i>
                <i class="ri-pinterest-fill"></i>
                <i class="ri-youtube-fill"></i>
            </div>
            <div className="securityContainer">
                <div className="securityItem">
                    <i class="ri-key-2-fill"></i>
                    Site Seguro
                </div>
                <div className="securityItem">
                    <i class="ri-lock-2-line"></i>
                    SSL Encriptado
                </div>
            </div>

        </footer>
    )
}