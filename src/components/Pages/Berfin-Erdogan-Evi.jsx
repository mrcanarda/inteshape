import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class BerfinErdoganEvi extends React.Component {
    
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
                        title="Berfin Erdoğan Evi – Özel Konut Projesi" 
                        pagename="Proje Detayı" 
                        description="Berfin Erdoğan Evi projesi, EKA Mimarlık & Mühendislik tarafından tasarlanarak hayata geçirilen, modern yaşamın estetik anlayışını yansıtan özgün bir konut projesidir." 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>Özel Konut Tasarımı & Uygulama</h3>
                                            <p>Berfin Erdoğan Evi projesi, EKA Mimarlık & Mühendislik tarafından tasarlanarak hayata geçirilen, modern yaşamın estetik anlayışını yansıtan özgün bir konut projesidir. Aydınlık, ferah ve fonksiyonel yaşam alanlarıyla öne çıkan bu proje, çağdaş mimarinin yalın çizgilerini sıcak bir atmosferle birleştirmektedir.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Temmuz 2023</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Berfin Erdoğan</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Özel Konut Tasarımı & Uygulama</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>İstanbul</p>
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
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/01.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/02.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/03.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/04.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/05.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 5" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/06.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 6" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/07.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 7" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/08.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 8" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/09.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 9" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/10.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 10" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/11.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 11" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Berfin Erdoğan Evi/12.jpg')} alt="Berfin Erdoğan Evi - Fotoğraf 12" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında iç ve dış mekânlar arasında kesintisiz akış sağlanarak bütüncül bir yaşam deneyimi oluşturuldu. Doğal ışığı maksimize eden açıklıklar ve yönelimler sayesinde aydınlık ve ferah bir atmosfer kurgulandı. Minimalist detaylar ile sade ama karakterli yaşam alanları tasarlandı. Kullanıcı deneyimini ön plana çıkaran fonksiyonel yerleşim planları hayata geçirildi. Berfin Erdoğan Evi, EKA Mimarlık & Mühendislik'in zarafet, sadelik ve çağdaşlık anlayışını yansıtan, modern mimarinin estetik çizgisini işlevsellikle buluşturan özel projelerden biridir.</p>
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

export default BerfinErdoganEvi;
