import React from 'react';
import { NavLink } from 'react-router-dom';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

const projects = [
    {
        image: require('./../../images/Projelerimiz Anasayfa/BKM Mutfak-Maslak.png'),
        title: 'BKM Mutfak-Maslak',
        description: 'Modern restoran tasarımında estetik ve fonksiyonellik.',
        slug: 'bkm-mutfak-maslak'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Galliard.png'),
        title: 'The Galliard Brasserie',
        description: 'AVM içi restoran tasarımında yenilikçi yaklaşım.',
        slug: 'galliard-brasserie'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Riva 2093.png'),
        title: 'Riva 2093',
        description: 'Modern konut projesinde yaşam kalitesi ve sürdürülebilirlik.',
        slug: 'riva-2093'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Emar Square Mall.jpg'),
        title: 'Emar Square Mall',
        description: 'AVM içi restoran tasarımında yenilikçi yaklaşım.',
        slug: 'emar-square-mall'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Huqqabaz-Hilltown.png'),
        title: 'Huqqabaz-Hilltown',
        description: 'Modern restoran tasarımında estetik ve fonksiyonellik.',
        slug: 'huqqabaz'
    }
]

var bgimg1 = require('./../../images/background/cross-line2.png');

class Projects6 extends React.Component {
    render() {
        const options = {
            loop: true,
            autoplay: false,
            center: false,
            items: 3,
            margin: 40,
            nav: true,
            dots: false,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
            responsive: {
                0: {
                    items: 1,
                    margin: 15,
                },
                640: {
                    items: 2,
                    margin: 15
                },
                768: {
                    items: 2,
                    margin: 15
                },
                991: {
                    items: 3,
                    margin: 15
                },
                1200: {
                    items: 3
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
                                <div className="sx-separator-outer separator-left">
                                    <div className="sx-separator bg-white bg-moving bg-repeat-x" style={{ backgroundImage: 'url(' + bgimg1 + ')' }}>
                                        <h3 className="sep-line-one">Benzer Projeler</h3>
                                    </div>
                                </div>
                            </div>
                            {/* TITLE END */}
                            <div className="work-carousel-outer">
                                <OwlCarousel className="owl-carousel mfp-gallery project-carousel project-carousel3 owl-btn-vertical-center p-lr80" {...options}>
                                    {projects.map((item, index) => (
                                        <div key={index} className="item">
                                            <div className="project-mas m-a30">
                                                <div className="image-effect-one">
                                                    <img src={item.image} alt="" />
                                                    <div className="figcaption">
                                                        <a className="mfp-link" href={item.image}>
                                                            <i className="fa fa-arrows-alt" />
                                                        </a>
                                                    </div>
                                                </div>
                                                <div className="project-info p-t20">
                                                    <h4 className="sx-tilte  m-t0"><NavLink to={`/${item.slug}`}>{item.title}</NavLink></h4>
                                                    <p>{item.description}</p>
                                                    <NavLink to={`/${item.slug}`}><i className="link-plus bg-primary" /></NavLink>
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

export default Projects6;