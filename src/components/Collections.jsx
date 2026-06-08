import './Collections.css'
import collectionOne from '../assets/colection-one.jpg'
import collectionTwo from '../assets/colection-two.jpg'
import collectionThree from '../assets/collection-three.jpg'
import collectionFour from '../assets/colection-four.jpg'

export const Collections = ()=>{

    return(
        <div className="collectionsContainer">
            <div className="collectionsHeader">
                <h2>Coleções Exclusivas</h2>
                <a href="#">Ver todas as coleções <i class="ri-arrow-right-long-line"></i></a>
            </div>
            <div className="collectionsContent">

                <div className="collectionsItem">
                    <span>Perfumes</span>
                    <a href="#">Ver Coleção</a>
                    <img src={collectionOne} alt="" />
                </div>
                <div className="collectionsItem">
                    <span>Joias & Relógios</span>
                    <a href="#">Ver Coleção</a>
                    <img src={collectionTwo} alt="" />
                </div>
                <div className="collectionsItem">
                    <span>Moda</span>
                    <a href="#">Ver Coleção</a>
                    <img src={collectionThree} alt="" />
                </div>
                <div className="collectionsItem">
                    <span>Beleza</span>
                    <a href="#">Ver Coleção</a>
                    <img src={collectionFour} alt="" />
                </div>
            </div>

        </div>
    )
}