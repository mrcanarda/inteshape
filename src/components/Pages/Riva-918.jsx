import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class Riva918 extends React.Component {
    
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
                        title="Riva 918 – Müstakil Villa Projesi" 
                        pagename="Proje Detayı" 
                        description="Riva 918 projesi, EKA Mimarlık & Mühendislik ekibi tarafından tasarlanıp sahada eksiksiz bir şekilde uygulanan, 6 oda, 1 salon, mutfak, 3 banyo, 1 WC ve 1 depodan oluşan modern bir müstakil villa projesidir." 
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
                                            <p>Riva 918 projesi, EKA Mimarlık & Mühendislik ekibi tarafından tasarlanıp sahada eksiksiz bir şekilde uygulanan, 6 oda, 1 salon, mutfak, 3 banyo, 1 WC ve 1 depodan oluşan modern bir müstakil villa projesidir.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Ocak 2024</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Riva Gayrimenkul</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Özel Konut Tasarımı & Uygulama</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Riva, Beykoz – İstanbul</p>
                                                    </li>

                                                    <li>
                                                        <h4 className="m-b10">Alan</h4>
                                                        <p>495 m² arsa</p>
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
                                                <img src={require('./../../images/Proje Details/Riva 918/01.jpg')} alt="Riva 918 - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/02.jpg')} alt="Riva 918 - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/03.jpg')} alt="Riva 918 - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/04.jpg')} alt="Riva 918 - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/05.jpg')} alt="Riva 918 - Fotoğraf 5" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/06.jpg')} alt="Riva 918 - Fotoğraf 6" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/07.jpg')} alt="Riva 918 - Fotoğraf 7" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/08.jpg')} alt="Riva 918 - Fotoğraf 8" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/09.jpg')} alt="Riva 918 - Fotoğraf 9" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/10.jpg')} alt="Riva 918 - Fotoğraf 10" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/11.jpg')} alt="Riva 918 - Fotoğraf 11" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Riva 918/12.jpg')} alt="Riva 918 - Fotoğraf 12" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Doğayla bütünleşik konumu, çağdaş tasarım dili ve fonksiyonel planlamasıyla, yeni sahiplerine konforlu ve huzurlu bir yaşam vaat ediyor. Proje kapsamında akıllı ev teknolojileri ile modern yaşamın gereksinimlerine uygun, teknolojik bir altyapı sağlandı. Yerden ısıtma sistemi ile dengeli ve konforlu bir iç mekân iklimi oluşturuldu. Minimal tasarım ilkeleri doğrultusunda ferah, estetik ve işlevsel yaşam alanları tasarlandı. Çağdaş mimari yaklaşım, estetik detaylar ve fonksiyonel planlama bir araya getirilerek kullanıcı ihtiyaçlarına eksiksiz yanıt veren bir yapı ortaya kondu.</p>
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

export default Riva918;
