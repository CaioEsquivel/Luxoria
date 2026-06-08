import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, Scrollbar, EffectFade } from 'swiper/modules'; 
import imgOne from '../assets/swiper-one.png'
import imgTwo from '../assets/swiper-two.jpg'
import imgThree from '../assets/swiper-three.jpg'

import './swiper.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade'; // ← adicionar

function BannerSwiper() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, Scrollbar, EffectFade]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      scrollbar={{ draggable: true }}
      slidesPerView={1}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      loop={true}

    >
        <SwiperSlide>
            <div className='banner-container'>
                <div className="banner-content">
                    <span>Exclusivo</span>
                    <h1>Essência de Elegância Atemporal</h1>
                    <h3>Descubra fragrâncias icônicas e crie  sua assinatura inesquecível.</h3>
                    <button>Descubra agora <i className="ri-arrow-right-line"></i></button>
                </div>
                <img src={imgOne} alt="" />
                <div className="banner-number" style={{'--index': 5}}>
                    <span>01</span>
                </div>

            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='banner-container'>
                <div className="banner-content">
                    <span>Novo</span>
                    <h1>A Arte do Perfume Perfeito</h1>
                    <h3>Cada fragrância conta uma história única. Qual será a sua?</h3>
                    <button>Explorar coleção <i className="ri-arrow-right-line"></i></button>
                </div>
                <img src={imgTwo} alt="" />
                <div className="banner-number" style={{'--index': 18}}>
                    <span>02</span>
                </div>
                

            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='banner-container'>
                <div className="banner-content">
                    <span>Premium</span>
                    <h1>Desperte os Sentidos</h1>
                    <h3>Fragrâncias que ficam na memória de quem passa por você.</h3>
                    <button>Ver fragrâncias <i className="ri-arrow-right-line"></i></button>
                </div>
                <img src={imgThree} alt="" />
                <div className="banner-number" style={{'--index': 32}}>
                    <span>03</span>
                </div>

            </div>
        </SwiperSlide>
        </Swiper>
    );
    }

    export default BannerSwiper;