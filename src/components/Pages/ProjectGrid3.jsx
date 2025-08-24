import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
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
        image: require('./../../images/Proje Details/BKM Mutfak-Maslak/01.jpg'),
        title: 'BKM Mutfak-Maslak',
        address: 'Maslak, İstanbul',
        filter: 'cat-1',
        slug: 'bkm-mutfak-maslak'
    },
    {
        image: require('./../../images/Proje Details/The Galliard Brasserie/01.jpg'),
        title: 'The Galliard Brasserie',
        address: 'İstanbul',
        filter: 'cat-1',
        slug: 'galliard-brasserie'
    },
    {
        image: require('./../../images/Proje Details/Emar Square Mall/01.jpg'),
        title: 'Emar Square Mall',
        address: 'Emar Square Mall, İstanbul',
        filter: 'cat-1',
        slug: 'emar-square-mall'
    },
    {
        image: require('./../../images/Proje Details/Gloria Jean\'s Emaar/01.jpg'),
        title: 'Gloria Jean\'s Emaar',
        address: 'Emaar, İstanbul',
        filter: 'cat-1',
        slug: 'gloria-jeans'
    },
    {
        image: require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /01.jpg'),
        title: 'HUQQABAZ Istanbul Hilltown AVM',
        address: 'Hilltown AVM, İstanbul',
        filter: 'cat-1',
        slug: 'huqqabaz'
    },
    
    // Mağazalar (cat-2)
    {
        image: require('./../../images/Proje Details/Lokal Plants - Etiler/02.jpg'),
        title: 'Lokal Plants - Etiler',
        address: 'Etiler, İstanbul',
        filter: 'cat-2',
        slug: 'lokal-plants-etiler'
    },
    {
        image: require('./../../images/Proje Details/HAYS, Optimum AVM/01.jpeg'),
        title: 'HAYS, Optimum AVM',
        address: 'Optimum AVM, İstanbul',
        filter: 'cat-2',
        slug: 'hays-optimum-avm'
    },
    
    // Konutlar (cat-3)
    {
        image: require('./../../images/Proje Details/Riva 2093/01.png'),
        title: 'Riva 2093',
        address: 'Riva, İstanbul',
        filter: 'cat-3',
        slug: 'riva-2093'
    },
    {
        image: require('./../../images/Proje Details/Riva 263/01.jpg'),
        title: 'Riva 263',
        address: 'Riva, İstanbul',
        filter: 'cat-3',
        slug: 'riva-263'
    },
    {
        image: require('./../../images/Proje Details/Riva 918/01.jpg'),
        title: 'Riva 918',
        address: 'Riva, İstanbul',
        filter: 'cat-3',
        slug: 'riva-918'
    },
    
    // Kentsel Dönüşüm (cat-4)
    {
        image: require('./../../images/Proje Details/Barbaros 54/1.png'),
        title: 'Barbaros 54',
        address: 'Barbaros Mahallesi, İstanbul',
        filter: 'cat-4',
        slug: 'barbaros-54'
    },
    {
        image: require('./../../images/Proje Details/Barbaros 41/01.png'),
        title: 'Barbaros 41',
        address: 'Barbaros Mahallesi, İstanbul',
        filter: 'cat-4',
        slug: 'barbaros-41'
    },
    {
        image: require('./../../images/Proje Details/Mostar 6/01.png'),
        title: 'Mostar 6',
        address: 'Mostar Mahallesi, İstanbul',
        filter: 'cat-4',
        slug: 'mostar-6'
    },
    
    // İç Mimari & Dekorasyon (cat-5)
    {
        image: require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/03.jpg'),
        title: 'BKM Tiyatro | One Tower AVM – Ankara',
        address: 'One Tower AVM, Ankara',
        filter: 'cat-5',
        slug: 'bkm-tiyatro-ankara'
    },
    {
        image: require('./../../images/Proje Details/ONG Yoga/01.jpg'),
        title: 'ONG Yoga',
        address: 'İstanbul',
        filter: 'cat-5',
        slug: 'ong-yoga'
    },
    {
        image: require('./../../images/Proje Details/Maya Eczanesi/01.jpg'),
        title: 'Maya Eczanesi',
        address: 'İstanbul',
        filter: 'cat-5',
        slug: 'maya-eczanesi'
    },
    {
        image: require('./../../images/Proje Details/Emre Özenalp Kliniği/01.jpg'),
        title: 'Emre Özenalp Kliniği',
        address: 'İstanbul',
        filter: 'cat-5',
        slug: 'emre-ozenalp-klinigi'
    },
    {
        image: require('./../../images/Proje Details/Berfin Erdoğan Evi/01.jpg'),
        title: 'Berfin Erdoğan Evi',
        address: 'İstanbul',
        filter: 'cat-5',
        slug: 'berfin-erdogan-evi'
    }
];

var bnrimg = '/assets/media/images/Projelerimiz.png';

class ProjectGrid3 extends React.Component {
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
                    
                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding">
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
                            <ul className="masonry-outer mfp-gallery work-grid row clearfix list-unstyled">
                                {projects.map((item, index) => (
                                    <div key={index} className={`${item.filter} masonry-item  col-lg-4 col-md-6 col-sm-12 m-b30`}>
                                        <div className="sx-box image-hover-block">
                                            <div className="sx-thum-bx">
                                                <img src={item.image} alt={item.title} />
                                            </div>
                                            <div className="sx-info  p-t20 text-white">
                                                <h4 className="sx-tilte"><NavLink to={`/${item.slug}`}>{item.title}</NavLink></h4>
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

                <Footer2 />
            </>
        );
    };
};

export default ProjectGrid3;