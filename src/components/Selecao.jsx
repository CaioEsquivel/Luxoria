import './selecao.css'
import perfumeselection from '../assets/perfumeselection.png'
import relogioselection from '../assets/relogioselection.png'
import bolsaselection from '../assets/bolsaselection.png'
import cremeselection from '../assets/cremeselection.png'
import anelselection from '../assets/anelselection.png'

export const Selecao = ()=>{

    return(
        <div className="selectionContainer">
            <div className="selectionHeader">
                <h2>Seleção Luxoria</h2>
                <div className="headerToggle">
                    <i class="ri-arrow-left-s-line"></i>
                    <i class="ri-arrow-right-s-line"></i>
                </div>
            </div>
            <div className="selectionContent">

                <div className="selectionItem">
                    <img src={perfumeselection} alt="" />
                    <div className="itemContent">
                        <h3>CREED</h3>
                        <p>Aventus Eau de Parfum</p>
                        <span>R$ 1.850,00</span>
                    </div>
                    <div className="itemButton">
                        <i class="ri-poker-hearts-line"></i>
                        <i class="ri-shopping-bag-3-line"></i>
                    </div>
                </div>
                <div className="selectionItem">
                    <img src={relogioselection} alt="" />
                    <div className="itemContent">
                        <h3>CREED</h3>
                        <p>Aventus Eau de Parfum</p>
                        <span>R$ 1.850,00</span>
                    </div>
                    <div className="itemButton">
                        <i class="ri-poker-hearts-line"></i>
                        <i class="ri-shopping-bag-3-line"></i>
                    </div>
                </div>
                <div className="selectionItem">
                    <img src={bolsaselection} alt="" />
                    <div className="itemContent">
                        <h3>CREED</h3>
                        <p>Aventus Eau de Parfum</p>
                        <span>R$ 1.850,00</span>
                    </div>
                    <div className="itemButton">
                        <i class="ri-poker-hearts-line"></i>
                        <i class="ri-shopping-bag-3-line"></i>
                    </div>
                </div>
                <div className="selectionItem">
                    <img src={cremeselection} alt="" />
                    <div className="itemContent">
                        <h3>CREED</h3>
                        <p>Aventus Eau de Parfum</p>
                        <span>R$ 1.850,00</span>
                    </div>
                    <div className="itemButton">
                        <i class="ri-poker-hearts-line"></i>
                        <i class="ri-shopping-bag-3-line"></i>
                    </div>
                </div>
                <div className="selectionItem">
                    <img src={anelselection} alt="" />
                    <div className="itemContent">
                        <h3>CREED</h3>
                        <p>Aventus Eau de Parfum</p>
                        <span>R$ 1.850,00</span>
                    </div>
                    <div className="itemButton">
                        <i class="ri-poker-hearts-line"></i>
                        <i class="ri-shopping-bag-3-line"></i>
                    </div>
                </div>
                
            </div>

        </div>

    )
} 