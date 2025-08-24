import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class EmreOzenalpKlinigi extends React.Component {
    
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
                        title="Emre Özenalp Kliniği – Lotus Nişantaşı" 
                        pagename="Proje Detayı" 
                        description="Emre Özenalp Kliniği projesi, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanarak Lotus Nişantaşı yapısında hayata geçirildi." 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>Klinik Tasarımı & Uygulama</h3>
                                            <p>Emre Özenalp Kliniği projesi, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanarak Lotus Nişantaşı yapısında hayata geçirildi. İki ayrı dairenin birleştirilmesiyle oluşturulan 250 m²'lik tek hacimli muayenehane, modern ve fonksiyonel bir anlayışla tasarlandı.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Ağustos 2023</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Emre Özenalp</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Klinik Tasarımı & Uygulama</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Lotus Nişantaşı, İstanbul</p>
                                                    </li>

                                                    <li>
                                                        <h4 className="m-b10">Alan</h4>
                                                        <p>250 m²</p>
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
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/01.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/02.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/03.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/04.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/05.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 5" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/06.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 6" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/07.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 7" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/08.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 8" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/09.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 9" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/10.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 10" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/11.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 11" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Emre Özenalp Kliniği/12.jpg')} alt="Emre Özenalp Kliniği - Fotoğraf 12" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında 250 m² tek hacimli muayenehane: İki dairenin bütünleştirilmesiyle işlevsel, akışkan ve bütüncül bir mekân oluşturuldu. Feminen tasarım dili: Kadın kullanıcı odaklı yaklaşım doğrultusunda, yumuşak hatlar, yuvarlak formlar ve zarif detaylar ön plana çıkarıldı. Estetik ve işlevsellik dengesi: Klinik ihtiyaçlarını karşılayan çözümler, modern ve huzurlu bir atmosfer ile birleştirildi. Kadın hastalara yönelik hizmet anlayışını destekleyen feminen, zarif ve modern tasarım diliyle şekillenen Emre Özenalp Kliniği, medikal alanda işlevselliği şıklıkla buluşturan nitelikli bir tasarım örneği olarak öne çıkmaktadır.</p>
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

export default EmreOzenalpKlinigi;
