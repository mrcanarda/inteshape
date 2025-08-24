import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class BKMTiyatroAnkara extends React.Component {
    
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
                        title="BKM Tiyatro – One Tower AVM, Ankara" 
                        pagename="Proje Detayı" 
                        description="BKM Tiyatro Çocuk Drama Eğitim Merkezi, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanarak Ankara One Tower AVM içerisinde hayata geçirildi. Projenin ana hedefi, çocukların yaratıcılıklarını özgürce ifade edebilecekleri, modern, işlevsel ve ilham verici bir mekân oluşturmaktı." 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>Çocuk Drama Eğitim Merkezi Tasarımı & Uygulama</h3>
                                            <p>BKM Tiyatro Çocuk Drama Eğitim Merkezi, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanarak Ankara One Tower AVM içerisinde hayata geçirildi. Projenin ana hedefi, çocukların yaratıcılıklarını özgürce ifade edebilecekleri, modern, işlevsel ve ilham verici bir mekân oluşturmaktı.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Kasım 2023</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>BKM Tiyatro</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Çocuk Drama Eğitim Merkezi Tasarımı & Uygulama</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>One Tower AVM, Ankara</p>
                                                    </li>

                                                    <li>
                                                        <h4 className="m-b10">Alan</h4>
                                                        <p>1.000 m²</p>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="m-b0">
                                                <div className="sx-divider divider-1px  bg-black"><i className="icon-dot c-square" /></div>
                                            </div>
                                            <ul className="social-icons social-square social-darkest m-b0">
                                                <li><a href="https://www.instagram.com/ekamimarlikmuhendislik?igsh=MTRndzBpajg2b205MA==" target="_blank" className="fa fa-instagram" /></li>
                                                <li><a href="https://www.linkedin.com/company/eka-mimarlikmuhendislik/?viewAsMember=true" target="_blank" className="fa fa-linkedin" /></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 col-md-5 ">
                                    <div className="project-detail-outer">
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/01.jpg')} alt="BKM Tiyatro - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/02.jpg')} alt="BKM Tiyatro - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/03.jpg')} alt="BKM Tiyatro - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/04.jpg')} alt="BKM Tiyatro - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/05.jpg')} alt="BKM Tiyatro - Fotoğraf 5" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/06.jpg')} alt="BKM Tiyatro - Fotoğraf 6" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/07.jpg')} alt="BKM Tiyatro - Fotoğraf 7" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/08.jpg')} alt="BKM Tiyatro - Fotoğraf 8" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/09.jpg')} alt="BKM Tiyatro - Fotoğraf 9" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/10.jpg')} alt="BKM Tiyatro - Fotoğraf 10" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/11.jpg')} alt="BKM Tiyatro - Fotoğraf 11" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/12.jpg')} alt="BKM Tiyatro - Fotoğraf 12" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/13.jpg')} alt="BKM Tiyatro - Fotoğraf 13" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/14.jpg')} alt="BKM Tiyatro - Fotoğraf 14" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/15.jpg')} alt="BKM Tiyatro - Fotoğraf 15" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/16.jpg')} alt="BKM Tiyatro - Fotoğraf 16" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/BKM Tiyatro | One Tower AVM – Ankara/17.jpg')} alt="BKM Tiyatro - Fotoğraf 17" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında yaratıcılığı destekleyen mekân kurgusu: Açık, ferah ve akışkan alanlar, çocukların rahatça hareket edebileceği şekilde tasarlandı. Profesyonel sahne ve akustik düzenlemeler: Eğitim kalitesini artırmak için gelişmiş teknik altyapı ve akustik çözümler sağlandı. Estetik ve işlevsellik dengesi: Renk, doku ve malzeme seçimleri, hem görsel zenginlik hem de yüksek dayanıklılık sağlamak amacıyla özenle yapıldı. EKA Mimarlık & Mühendislik, BKM Tiyatro projesinde estetik anlayış ile işlevselliği bir araya getirerek, küçük sanatçılara ilham verecek ve yaratıcılığı teşvik edecek modern bir eğitim alanı tasarlamıştır.</p>
                            </div>
                        </div>
                    </div>
                    {/* SECTION CONTENT END  */}
                    <Projects6 />
                </div>

                <Footer2 />
            </>
        );
    };
};

export default BKMTiyatroAnkara;
