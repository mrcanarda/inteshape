import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';

var bnrimg = require('./../../images/Blog Hero.JPG');
var bgimg1 = require('./../../images/background/cross-line2.png');

class BlogSingleBesiktas extends React.Component {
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
                <div className="page-content ">
                    <Banner title="Haber Detayları" pagename="Kentsel Gündem" description="İstanbul'un kentsel dönüşüm sürecinde güncel gelişmeler, projeler ve yenilikler hakkında detaylı bilgi alın." bgimage={bnrimg}/>
                    {/* SECTION CONTENT START */}
                    <div className="section-full p-t80 p-b50 inner-page-padding">
                        <div className="container">
                            <div className="blog-single-space max-w900 ml-auto mr-auto">
                                {/* BLOG START */}
                                <div className="blog-post blog-detail text-black">
                                    <div className="sx-post-media">
                                        <div className="portfolio-item">
                                            <img className="img-responsive" src="/assets/media/images/Besiktas haber.png" alt="Beşiktaş Kentsel Dönüşüm"/>
                                        </div>
                                    </div>
                                    <div className="sx-post-meta  m-t20">
                                        <ul>
                                            <li className="post-date"><strong>22 </strong> <span>Ağustos 2025</span> </li>
                                            <li className="post-category"><span>Kentsel Dönüşüm</span></li>
                                        </ul>
                                    </div>
                                    <div className="sx-post-title ">
                                        <h3 className="post-title">Beşiktaş Belediyesi Kentsel Dönüşüm İçin İlk Kepçe Vurdu!</h3>
                                    </div>
                                    <div className="sx-post-text">
                                        <p>Beşiktaş'ta Akat Mahallesi, Zeytinoğlu Caddesi'nde iki binanın yıkımının başlamasıyla kentsel dönüşüm çalışmalarının ilk adımı atılmış oldu. Beşiktaş İmar A.Ş. tarafından gerçekleştirilen ilk dönüşüm yıkımında, Belediye Başkanı Rıza Akpolat'ta yer aldı.</p>
                                        
                                        <p>Beşiktaş Belediyesi, Akat Mahallesi Zeytinoğlu Caddesi'nde bulunan Manolya ve Yakar Apartmanlarını yıkarak kentsel dönüşüm çalışmasını başlattı. Belediye iştiraki olan Beşiktaş İmar A.Ş. tarafından gerçekleştirilen ilk yıkımla birlikte yerinde dönüşüm faaliyetleri uygulanmaya geçti.</p>

                                        <h4 className="m-b20">BEŞİKTAŞ BELEDİYE BAŞKANI RIZA AKPOLAT'IN KONUŞMASI</h4>
                                        <p>Beşiktaş Belediye Başkanı Rıza Akpolat dönüşüm alanında yaptığı konuşmasında, "Beşiktaş Belediyesi açısından bugün tarihi bir gün. Beşiktaş yapı stokunun yüzde 78'i, 1980 öncesi yapılmış riskli yapılardan oluşuyor. Bütün komşularımız hem binalarının dönüşümüyle ilgili hem de diğer hukuki süreçlerle ilgili Beşiktaş İmar A.Ş.'ye başvurarak doğru bilgi ve belgeye ulaşabilirler. Biz onların yerine dönüşüm süreçlerini baştan sona yönetmeye talibiz" dedi.</p>

                                        <h4 className="m-b20">"BU YIKIM BİR BAŞLANGIÇ"</h4>
                                        <p>Beşiktaş Belediyesi Kentsel Dönüşüm'den Sorumlu Başkan Yardımcısı ve aynı zamanda Beşiktaş İmar A.Ş. Yönetim Kurulu Başkanı Oylum Işık da yenilenme sürecini değerlendirirken Beşiktaş'ın tarihi bir semt olduğuna dikkat çekti. Oylum Işık, yıpranmış yapı stoğunun çok fazla olduğunu belirtirken deprem gerçeğinin yerinde dönüşümü zorunlu kıldığını hatırlattı.</p>

                                        <h4 className="m-b20">BEŞİKTAŞ İMAR A.Ş.'NİN ROLÜ</h4>
                                        <p>Işık, Beşiktaş İmar A.Ş.'nin rolünü şu şekilde tarif etti: "Hem belediye, hem de Beşiktaş İmar A.Ş. olarak kentsel dönüşüm sürecinde hak sahiplerinin temsilciliğini yapıyoruz. Amacımız yıkım aşamasından yenilenme sürecine kadar semt sakininin yanında olmak, bu süreçte onların haklarını en doğru şekilde korumak, güven içinde yenilenmelerine yardımcı olmak."</p>

                                        <h4 className="m-b20">PROJE DETAYLARI</h4>
                                        <p>Kentsel dönüşüm projesi kapsamında Akat Mahallesi'nde bulunan iki apartmanın yıkımı tamamlandıktan sonra, modern ve depreme dayanıklı yeni binalar inşa edilecek. Proje sürecinde hak sahiplerinin tüm hakları korunacak ve dönüşüm süreci Beşiktaş İmar A.Ş. tarafından profesyonel bir şekilde yönetilecek.</p>
                                    </div>
                                    
                                    <div className="post-controls p-t30">
                                        <div className="d-flex justify-content-between">
                                            <div className="prev-post"><NavLink to={"/blog-grid"}>← Diğer Haberler</NavLink></div>
                                            <div className="next-post"><NavLink to={"/"}>Ana Sayfaya Dön →</NavLink></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* SECTION CONTENT END */}
                </div>

                <Footer2 />
            </>
        );
    };
};

export default BlogSingleBesiktas;
