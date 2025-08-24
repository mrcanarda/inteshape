import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class Barbaros54 extends React.Component {
    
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
                        title="Barbaros 54 – Kentsel Dönüşüm Projesi" 
                        pagename="Proje Detayı" 
                        description="Barbaros 54 projesi, EKA Mimarlık & Mühendislik tarafından yürütülen kapsamlı anahtar teslim kentsel dönüşüm projelerinden biridir. Depreme dayanıksız olduğu tespit edilen mevcut yapının yıkılarak, aynı arsa üzerinde güvenli, modern ve konforlu bir yaşam alanı oluşturulması hedeflenmiştir." 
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
                                            <p>Barbaros 54 projesi, EKA Mimarlık & Mühendislik tarafından yürütülen kapsamlı anahtar teslim kentsel dönüşüm projelerinden biridir. Depreme dayanıksız olduğu tespit edilen mevcut yapının yıkılarak, aynı arsa üzerinde güvenli, modern ve konforlu bir yaşam alanı oluşturulması hedeflenmiştir.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Ocak 2024</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>Barbaros Mahallesi Sakinleri</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Anahtar Teslim Kentsel Dönüşüm</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Barbaros, İstanbul</p>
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
                                                <img src={require('./../../images/Proje Details/Barbaros 54/1.png')} alt="Barbaros 54 - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Barbaros 54/2.png')} alt="Barbaros 54 - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Barbaros 54/3.png')} alt="Barbaros 54 - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Barbaros 54/4.png')} alt="Barbaros 54 - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/Barbaros 54/5.png')} alt="Barbaros 54 - Fotoğraf 5" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında mevcut binanın teknik analizleri ve risk raporları titizlikle hazırlanmıştır. Yeni yapı, güncel deprem yönetmeliklerine uygun şekilde tasarlanmıştır. Mimari, statik, mekanik ve elektrik projeleri, entegre bir planlama yaklaşımıyla hazırlanmıştır. Tüm uygulama süreçleri, EKA Mimarlık & Mühendislik'in uzman kadrosu tarafından sahada eksiksiz bir şekilde yönetilmiştir. Barbaros 54 projesi, yalnızca yeni bir bina değil; güvenli, sürdürülebilir ve modern bir yaşam alanı inşa ederek kullanıcılarına yeni bir başlangıç sunmuştur.</p>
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

export default Barbaros54;
