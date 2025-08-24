import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class Huqqabaz extends React.Component {
    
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
                        title="HuQQabaz – Hilltown AVM" 
                        pagename="Proje Detayı" 
                        description="İstanbul Hilltown AVM'de konumlanan 1.200 m²'lik HuQQabaz Restoran projesi, EKA Mimarlık & Mühendislik tarafından tüm inşai süreçler ve iş organizasyonu kapsamlı bir şekilde yönetilerek başarıyla tamamlandı." 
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
                                            <p>İstanbul Hilltown AVM'de konumlanan 1.200 m²'lik HuQQabaz Restoran projesi, EKA Mimarlık & Mühendislik tarafından tüm inşai süreçler ve iş organizasyonu kapsamlı bir şekilde yönetilerek başarıyla tamamlandı.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Ekim 2023</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Hilltown AVM</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Restoran & Yapısal Uygulama</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Hilltown AVM, İstanbul</p>
                                                    </li>

                                                    <li>
                                                        <h4 className="m-b10">Alan</h4>
                                                        <p>1.200 m²</p>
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
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /01.jpg')} alt="HuQQabaz - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /02.jpg')} alt="HuQQabaz - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /03.jpg')} alt="HuQQabaz - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /04.jpg')} alt="HuQQabaz - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /05.jpg')} alt="HuQQabaz - Fotoğraf 5" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /06.jpg')} alt="HuQQabaz - Fotoğraf 6" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /07.jpg')} alt="HuQQabaz - Fotoğraf 7" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /08.jpg')} alt="HuQQabaz - Fotoğraf 8" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /09.jpg')} alt="HuQQabaz - Fotoğraf 9" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /10.jpg')} alt="HuQQabaz - Fotoğraf 10" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /11.jpg')} alt="HuQQabaz - Fotoğraf 11" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /12.jpg')} alt="HuQQabaz - Fotoğraf 12" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /13.jpg')} alt="HuQQabaz - Fotoğraf 13" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /14.jpg')} alt="HuQQabaz - Fotoğraf 14" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /15.jpg')} alt="HuQQabaz - Fotoğraf 15" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /16.jpg')} alt="HuQQabaz - Fotoğraf 16" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /17.jpg')} alt="HuQQabaz - Fotoğraf 17" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /18.jpg')} alt="HuQQabaz - Fotoğraf 18" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /19.jpg')} alt="HuQQabaz - Fotoğraf 19" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /20.jpg')} alt="HuQQabaz - Fotoğraf 20" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında mekân organizasyonu ve iç mekân bölüntüleri detaylı olarak planlanıp uygulandı. Giydirme malzemeleri, tasarım konseptine uygun şekilde seçilerek yüksek hassasiyetle monte edildi. Asma kat ve bahçe kapama alanları için çelik konstrüksiyon projeleri hazırlanarak sahada eksiksiz bir şekilde uygulandı. Bu kapsamlı çalışma sayesinde, hem mimari tasarımın estetik çizgisine hem de işlevselliğe uygun, modern ve konforlu bir restoran mekânı hayata geçirildi.</p>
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

export default Huqqabaz;
