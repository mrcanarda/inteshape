import React from 'react';
import { NavLink } from 'react-router-dom';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

const services = [
    {
        image: require('./../../images/Homepage Kentsel Dönüsüm Photos/01.jpg'),
        title: 'Güvenli Yapılar',
        description: 'Deprem yönetmeliklerine uygun, dayanıklı ve modern konutlar.',
        slug: 'kentsel-donusum'
    },
    {
        image: require('./../../images/Homepage Kentsel Dönüsüm Photos/02.jpg'),
        title: 'Kentsel Dönüşümle Yenilenen Yaşam Alanları',
        description: 'Eskiyen binalarınızı modern, çevre dostu ve güvenli yaşam alanlarına dönüştürüyoruz.',
        slug: 'kentsel-donusum'
    },
    {
        image: require('./../../images/Homepage Kentsel Dönüsüm Photos/03.jpg'),
        title: 'Uzman Mühendislik Çözümleri',
        description: 'Kentsel dönüşüm sürecinizde, projelendirmeden teslimata kadar her aşamada yanınızdayız.',
        slug: 'kentsel-donusum'
    }
]

var bgimg1 = require('./../../images/background/cross-line2.png');

class SimilarProjects extends React.Component {
    render() {
        const options = {
            loop:true,
            autoplay:false,
            center: false,
            items:3,
            margin:40,
            nav:true,
            dots: true,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
            responsive:{
                0:{
                    items:1
                },
                768:{
                    items:1
                },			
                991:{
                    items:1
                }
            
                
            }
        };
        return (
            <>
                <div className="section-full p-tb80 bg-gray inner-page-padding">
                    <div className="container">
                        <div className="section-content">
                            {/* TITLE START */}
                            <div className="section-head">
                                <div className={`${this.props.alignment} sx-separator-outer`}>
                                    <div className="sx-separator bg-white bg-moving bg-repeat-x" style={{ backgroundImage: 'url(' + bgimg1 + ')' }}>
                                        <h3 className="sep-line-one">{this.props.title}</h3>
                                    </div>
                                </div>
                            </div>
                            {/* TITLE END */}
                            <div className="work-carousel-outer">
                                <OwlCarousel className="owl-carousel mfp-gallery project-carousel project-carousel1 owl-btn-vertical-center" {...options}>
                                    {services.map((item, index) => (
                                        <div key={index} className="item">
                                            <div className="sx-box   image-single-carousel bg-cover" style={{ backgroundImage: 'url(' + item.image + ')' }}>
                                                <div className="sx-info  p-t20 text-white">
                                                    <h4 className="sx-tilte m-t0"><NavLink to={`/${item.slug}`}>{item.title}</NavLink></h4>
                                                    <p>{item.description}</p>
                                                    <NavLink to={`/${item.slug}`} className="site-button btn-half button-sm"><span>Detayları Gör</span></NavLink>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </OwlCarousel>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }
};

export default SimilarProjects;