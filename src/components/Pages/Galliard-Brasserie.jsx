import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class GalliardBrasserie extends React.Component {
    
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
                        title="The Galliard Brasserie – Emaar Square Mall" 
                        pagename="Proje Detayı" 
                        description="İstanbul Üsküdar'da bulunan Emaar Square Mall'da yer alan The Galliard Brasserie, EKA Mimarlık & Mühendislik tarafından proje ve uygulama süreçleri titizlikle yürütülerek hayata geçirildi." 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>Restoran & Yapısal Uygulama</h3>
                                            <p>İstanbul Üsküdar'da bulunan Emaar Square Mall'da yer alan The Galliard Brasserie, EKA Mimarlık & Mühendislik tarafından proje ve uygulama süreçleri titizlikle yürütülerek hayata geçirildi.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Aralık 2023</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Emaar Square Mall</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Restoran & Yapısal Uygulama</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Emaar Square Mall, Üsküdar – İstanbul</p>
                                                    </li>

                                                    <li>
                                                        <h4 className="m-b10">Alan</h4>
                                                        <p>500 m²</p>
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
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/01.jpg')} alt="The Galliard Brasserie - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/02.jpg')} alt="The Galliard Brasserie - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/03.jpg')} alt="The Galliard Brasserie - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/04.jpg')} alt="The Galliard Brasserie - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/05.jpg')} alt="The Galliard Brasserie - Fotoğraf 5" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/06.jpg')} alt="The Galliard Brasserie - Fotoğraf 6" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/07.jpg')} alt="The Galliard Brasserie - Fotoğraf 7" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/08.jpg')} alt="The Galliard Brasserie - Fotoğraf 8" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/09.jpg')} alt="The Galliard Brasserie - Fotoğraf 9" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/10.jpg')} alt="The Galliard Brasserie - Fotoğraf 10" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/11.jpg')} alt="The Galliard Brasserie - Fotoğraf 11" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/12.jpg')} alt="The Galliard Brasserie - Fotoğraf 12" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/13.jpg')} alt="The Galliard Brasserie - Fotoğraf 13" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/14.jpg')} alt="The Galliard Brasserie - Fotoğraf 14" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/15.jpg')} alt="The Galliard Brasserie - Fotoğraf 15" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/16.jpg')} alt="The Galliard Brasserie - Fotoğraf 16" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/17.jpg')} alt="The Galliard Brasserie - Fotoğraf 17" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/18.jpg')} alt="The Galliard Brasserie - Fotoğraf 18" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/19.jpg')} alt="The Galliard Brasserie - Fotoğraf 19" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/20.jpg')} alt="The Galliard Brasserie - Fotoğraf 20" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/21.jpg')} alt="The Galliard Brasserie - Fotoğraf 21" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/The Galliard Brasserie/22.jpg')} alt="The Galliard Brasserie - Fotoğraf 22" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında kaba ve ince inşaat uygulamaları, proje tasarımına tam uyumlu şekilde tamamlandı. Çelik konstrüksiyon projeleri hazırlanarak sahada eksiksiz bir şekilde uygulandı. Çelik asma kat ve çelik çatı kaplama çalışmaları başarıyla gerçekleştirildi. Ayrıca, Emaar Square Mall içerisinde yer alan The Galliard ve Huqqa restoranlarının çelik çatı ve cephe kaplama uygulamaları da EKA Mimarlık & Mühendislik tarafından tamamlandı. Bu proje ile birlikte, modern yapısal çözümler ve estetik detaylar bir araya getirilerek The Galliard Brasserie için işlevsel, konforlu ve göz alıcı bir mekân tasarımı ortaya konuldu.</p>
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

export default GalliardBrasserie;
