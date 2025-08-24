import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class Mostar6 extends React.Component {
    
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
                        title="Mostar 6 – Kentsel Dönüşüm Projesi" 
                        pagename="Proje Detayı" 
                        description="Mostar 6 projesi, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanan, modern mühendislik çözümleriyle inşa edilmiş örnek bir yerinde kentsel dönüşüm projesidir." 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>Anahtar Teslim Kentsel Dönüşüm</h3>
                                            <p>Mostar 6 projesi, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanan, modern mühendislik çözümleriyle inşa edilmiş örnek bir yerinde kentsel dönüşüm projesidir. Deprem riski taşıyan eski yapı yıkılarak, aynı arsa üzerinde güvenli, modern ve fonksiyonel bir yaşam alanı hayata geçirilmiştir.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Ocak 2024</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Mostar Mahallesi Sakinleri</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Anahtar Teslim Kentsel Dönüşüm</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Bayrampaşa, İstanbul</p>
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
                                                <img src={require('./../../images/Proje Details/Mostar 6/01.png')} alt="Mostar 6 - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Mostar 6/02.png')} alt="Mostar 6 - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Mostar 6/03.png')} alt="Mostar 6 - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Mostar 6/04.png')} alt="Mostar 6 - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Mostar 6/05.png')} alt="Mostar 6 - Fotoğraf 5" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında depreme dayanıklı yeni yapı sistemi, güncel yönetmeliklere uygun olarak tasarlanmıştır. Ticari ve konut alanları, fonksiyonel kullanım çözümleri doğrultusunda bir arada planlanmıştır. Modern mimari yaklaşımı, çevreye uyumlu cephe ve iç mekân tasarımlarıyla birleştirilmiştir. Tüm süreçlerde, anahtar teslim mühendislik ve mimarlık hizmetleri entegre şekilde yürütülmüştür. Zemin katı mağaza/dükkan olarak değerlendirilen, üç normal kat ve bir çatı katından oluşan toplam 5 katlı bu yapı, yalnızca yapı güvenliği sağlamakla kalmamış; aynı zamanda yaşam kalitesini artırmayı hedefleyen, örnek bir deprem dönüşüm uygulaması olmuştur.</p>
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

export default Mostar6;
