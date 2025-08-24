import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer from './../Common/Footer';
import Banner from './../Elements/Banner';

const filters = [
    { label: "Restoranlar", filter: ".cat-1" },
    { label: "Mağazalar", filter: ".cat-2" },
    { label: "Konutlar", filter: ".cat-3" },
    { label: "Kentsel Dönüşüm", filter: ".cat-4" },
    { label: "İç Mimari & Dekorasyon", filter: ".cat-5" }
];

const projects = [
    // Restoranlar (cat-1)
    {
        image: require('./../../images/Projelerimiz Anasayfa/BKM Mutfak-Maslak.png'),
        title: 'BKM Mutfak-Maslak',
        address: 'Maslak, İstanbul',
        filter: 'cat-1'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Galliard.png'),
        title: 'The Galliard Brasserie',
        address: 'İstanbul',
        filter: 'cat-1'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Emar Square Mall.jpg'),
        title: 'Emar Square Mall',
        address: 'Emar Square Mall, İstanbul',
        filter: 'cat-1'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/BKM Mutfak-Maslak.png'),
        title: 'Gloria Jean\'s Emaar',
        address: 'Emaar, İstanbul',
        filter: 'cat-1'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Huqqabaz-Hilltown.png'),
        title: 'HUQQABAZ Istanbul Hilltown AVM',
        address: 'Hilltown AVM, İstanbul',
        filter: 'cat-1'
    },
    
    // Mağazalar (cat-2)
    {
        image: require('./../../images/Projelerimiz Anasayfa/Lokal Plants - Etiler.png'),
        title: 'Lokal Plants - Etiler',
        address: 'Etiler, İstanbul',
        filter: 'cat-2'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/HAYS, Optimum AVM.png'),
        title: 'HAYS, Optimum AVM',
        address: 'Optimum AVM, İstanbul',
        filter: 'cat-2'
    },
    
    // Konutlar (cat-3)
    {
        image: require('./../../images/Projelerimiz Anasayfa/Riva 2093.png'),
        title: 'Riva 2093',
        address: 'Riva, İstanbul',
        filter: 'cat-3'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Riva 263.png'),
        title: 'Riva 263',
        address: 'Riva, İstanbul',
        filter: 'cat-3'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Riva 918.png'),
        title: 'Riva 918',
        address: 'Riva, İstanbul',
        filter: 'cat-3'
    },
    
    // Kentsel Dönüşüm (cat-4)
    {
        image: require('./../../images/Projelerimiz Anasayfa/Barbaros 54.png'),
        title: 'Barbaros 54',
        address: 'Barbaros Mahallesi, İstanbul',
        filter: 'cat-4'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Barbaros 41.png'),
        title: 'Barbaros 41',
        address: 'Barbaros Mahallesi, İstanbul',
        filter: 'cat-4'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Barbaros 54.png'),
        title: 'Mostar 6',
        address: 'Mostar Mahallesi, İstanbul',
        filter: 'cat-4'
    },
    
    // İç Mimari & Dekorasyon (cat-5)
    {
        image: require('./../../images/Projelerimiz Anasayfa/BKM Tiyatro | One Tower AVM – Ankara.png'),
        title: 'BKM Tiyatro | One Tower AVM – Ankara',
        address: 'One Tower AVM, Ankara',
        filter: 'cat-5'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/ONG Yoga.png'),
        title: 'ONG Yoga',
        address: 'İstanbul',
        filter: 'cat-5'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Berfin Erdoğan Evi.png'),
        title: 'Maya Eczanesi',
        address: 'İstanbul',
        filter: 'cat-5'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/ONG Yoga.png'),
        title: 'Emre Özenalp Kliniği',
        address: 'İstanbul',
        filter: 'cat-5'
    },
    {
        image: require('./../../images/Projelerimiz Anasayfa/Berfin Erdoğan Evi.png'),
        title: 'Berfin Erdoğan Evi',
        address: 'İstanbul',
        filter: 'cat-5'
    }
]

var bnrimg = require('./../../images/banner/2.jpg');
var bgimg1 = require('./../../images/background/cross-line.png');

class ProjectGridNoGap3 extends React.Component {
    componentDidMount() {
        function loadScript(src) {
            return new Promise(function (resolve, reject) {
                var script = document.createElement('script');
                script.src = src;
                script.addEventListener('load', function () {
                    resolve();
                });
                script.addEventListener('error', function (e) {
                    reject(e);
                });
                document.body.appendChild(script);
                document.body.removeChild(script);
            })
        };

        loadScript('./assets/js/custom.js');
    };
    
    render() {
        return (
            <>
                <Header4 />
                <div className="page-content">
                    <Banner 
                        title="Projelerimiz" 
                        pagename="Tüm Projeler" 
                        description="EKA Mimarlık & Mühendislik olarak, İstanbul'un dört bir yanında yürüttüğümüz projelerle sadece binaları değil, yaşamları da yeniden inşa ediyoruz." 
                        bgimage={bnrimg}
                    />
                    
                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding">
                        <style>
                            {`
                                .filter-navigation li a:hover {
                                    background-color: #1C5090 !important;
                                    color: white !important;
                                }
                                .filter-navigation li.active a {
                                    background-color: #1C5090 !important;
                                    color: white !important;
                                }
                            `}
                        </style>
                        <div className="container">
                            {/* Filter Nav START */}
                            <div className="filter-wrap p-b30 text-center">
                                <ul className="filter-navigation masonry-filter clearfix">
                                    <li className="active"><NavLink to={"#"} className="btn from-top" data-filter="*" data-hover="Tümü">Tümü</NavLink></li>
                                    {filters.map((item, index) => (
                                        <li key={index}><NavLink to={"#"} className="btn from-top" data-filter={item.filter} >{item.label}</NavLink></li>
                                    ))}
                                </ul>
                            </div>
                            {/* Filter Nav END */}
                            
                            {/* GALLERY CONTENT START */}
                            <ul className="masonry-outer mfp-gallery work-grid clearfix list-unstyled no-col-gap ">
                                {projects.map((item, index) => (
                                    <div key={index} className={`${item.filter} masonry-item col-lg-4 col-md-6 col-sm-12`}>
                                        <div className="sx-box image-hover-block">
                                            <div className="sx-thum-bx">
                                                <img src={item.image} alt={item.title} />
                                            </div>
                                            <div className="sx-info  p-t20 text-white">
                                                <h4 className="sx-tilte"><NavLink to={"/project-detail1"}>{item.title}</NavLink></h4>
                                                <p className="m-b0">{item.address}</p>
                                            </div>
                                            <a className="mfp-link" href={item.image}>
                                                <i className="fa fa-arrows-alt" />
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </ul>
                            {/* GALLERY CONTENT END */}
                        </div>
                    </div>
                    {/* SECTION CONTENT END  */}
                </div>

                <Footer />
            </>
        );
    };
};

export default ProjectGridNoGap3;