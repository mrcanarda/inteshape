import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

class HAYSOptimumAVM extends React.Component {
    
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
                        title="HAYS – Optimum AVM" 
                        pagename="Proje Detayı" 
                        description="Doğal malzemelerin sıcak dokusunu modern bir estetikle buluşturan HAYS Mağazası, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanarak İzmir Optimum Outlet AVM'de ziyaretçilerine kapılarını açtı." 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>Mağaza Tasarımı & Uygulama</h3>
                                            <p>Doğal malzemelerin sıcak dokusunu modern bir estetikle buluşturan HAYS Mağazası, EKA Mimarlık & Mühendislik tarafından tasarlanıp uygulanarak İzmir Optimum Outlet AVM'de ziyaretçilerine kapılarını açtı.</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>Ağustos 2023</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>HAYS</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>Mağaza Tasarımı & Uygulama</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>Optimum AVM, İzmir</p>
                                                    </li>

                                                    <li>
                                                        <h4 className="m-b10">Alan</h4>
                                                        <p>138 m²</p>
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
                                                <img src={require('./../../images/Proje Details/HAYS, Optimum AVM/01.jpeg')} alt="HAYS - Fotoğraf 1" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HAYS, Optimum AVM/02.jpeg')} alt="HAYS - Fotoğraf 2" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HAYS, Optimum AVM/03.jpeg')} alt="HAYS - Fotoğraf 3" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HAYS, Optimum AVM/04.jpeg')} alt="HAYS - Fotoğraf 4" />
                                            </div>
                                        </div>
                                        <div className="project-detail-pic m-b30">
                                            <div className="sx-media">
                                                <img src={require('./../../images/Proje Details/HAYS, Optimum AVM/05.jpeg')} alt="HAYS - Fotoğraf 5" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">Proje kapsamında doğal malzeme kullanımı ile sıcak ve samimi bir mağaza atmosferi oluşturuldu. Yeni mağaza konsepti, estetik değerler ve marka kimliği dikkate alınarak tasarlandı. Renk uyumu sayesinde görsel bütünlük sağlandı. Dengeli ışık kullanımı ile mekânın aydınlatma konforu artırıldı. Ürünler, doğru sergileme teknikleri ile ön plana çıkarılarak alışveriş deneyimi zenginleştirildi. Yeni konseptiyle öne çıkan HAYS Mağazası, kullanıcı odaklı yaklaşımı ve modern tasarım anlayışı sayesinde ziyaretçilere estetik, konforlu ve fonksiyonel bir alışveriş ortamı sunuyor.</p>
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

export default HAYSOptimumAVM;
