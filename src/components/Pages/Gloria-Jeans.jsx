import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class GloriaJeans extends React.Component {
    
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
                        title="Gloria Jean's – Emaar Square Mall" 
                        pagename="Proje Detayı" 
                        description="Emaar Square Mall bünyesinde yer alan, tasarımı Urban Mimarlık tarafından gerçekleştirilen 125 m²'lik Gloria Jean's Cafe projesi, EKA Mimarlık & Mühendislik ekibi tarafından mimari tasarım ekibinin yönlendirmeleri doğrultusunda başarıyla hayata geçirildi." 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>Kafe Uygulama & Koordinasyon</h3>
                                            <p>Emaar Square Mall bünyesinde yer alan, tasarımı Urban Mimarlık tarafından gerçekleştirilen 125 m²'lik Gloria Jean's Cafe projesi, EKA Mimarlık & Mühendislik ekibi tarafından mimari tasarım ekibinin yönlendirmeleri doğrultusunda başarıyla hayata geçirildi.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Kasım 2023</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Gloria Jean's</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Kafe Uygulama & Koordinasyon</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Emaar Square Mall, Üsküdar – İstanbul</p>
                                                    </li>

                                                    <li>
                                                        <h4 className="m-b10">Alan</h4>
                                                        <p>125 m²</p>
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
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/01.jpg')} alt="Gloria Jean's - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/02.jpg')} alt="Gloria Jean's - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/03.jpg')} alt="Gloria Jean's - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/04.jpg')} alt="Gloria Jean's - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/05.jpg')} alt="Gloria Jean's - Fotoğraf 5" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/06.jpg')} alt="Gloria Jean's - Fotoğraf 6" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/07.jpg')} alt="Gloria Jean's - Fotoğraf 7" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/08.jpg')} alt="Gloria Jean's - Fotoğraf 8" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/09.jpg')} alt="Gloria Jean's - Fotoğraf 9" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/10.jpg')} alt="Gloria Jean's - Fotoğraf 10" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/11.jpg')} alt="Gloria Jean's - Fotoğraf 11" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/12.jpg')} alt="Gloria Jean's - Fotoğraf 12" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Gloria Jean\'s Emaar/13.jpg')} alt="Gloria Jean's - Fotoğraf 13" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında mimari tasarım ekibi tarafından hazırlanan uygulama projelerinin sahaya uyarlanması ve koordinasyonu gerçekleştirildi. Tüm mimari detaylar, eksiksiz ve titizlikle sahada uygulandı. Bitiş detayları, ana tasarıma tam uyumlu biçimde tamamlandı. Kaliteli uygulama süreci ve özenli koordinasyon sayesinde, Gloria Jean's projesi Emaar Square Mall içerisinde özgün tasarımı ve yüksek standartlı uygulama yaklaşımı ile dikkat çeken bir mekân olarak öne çıkmaktadır.</p>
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

export default GloriaJeans;
