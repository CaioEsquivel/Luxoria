import './FeaturesBar.css'

export const FeaturesBar = ()=>{


    return(
        <div className="FeaturesBarContainer">
            <div className="FeaturesBarElement">
                    <i className="ri-user-line"></i>
                    <div className="FeaturesBarText">
                        <h3>Atendimento Exclusivo</h3>
                        <span>Consutores especializados</span>
                    </div>
            </div>
            <div className="FeaturesBarElement">
                    <i className="ri-truck-line"></i>
                    <div className="FeaturesBarText">
                        <h3>Entrega premium</h3>
                        <span>Entrega segura e discreta</span>
                    </div>
            </div>
            <div className="FeaturesBarElement">
                    <i className="ri-cookie-line"></i>
                    <div className="FeaturesBarText">
                        <h3>Amostras de luxo</h3>
                        <span>Em todas as compras</span>
                    </div>
            </div>
            <div className="FeaturesBarElement">
                    <i class="ri-shopping-bag-3-line"></i>
                    <div className="FeaturesBarText">
                        <h3>Pagamento seguro</h3>
                        <span>Transações protegidas</span>
                    </div>
            </div>
        </div>

    )
}