import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';

var bnrimg = require('./../../images/Blog Hero.JPG');
var bgimg1 = require('./../../images/background/cross-line2.png');

class BlogSingle extends React.Component {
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
                                            <img className="img-responsive" src="/assets/media/images/Yarisi bizden.png" alt="Yarısı Bizden Kampanyası"/>
                                        </div>
                                    </div>
                                    <div className="sx-post-meta  m-t20">
                                        <ul>
                                            <li className="post-date"><strong>24 </strong> <span>Ağustos 2025</span> </li>
                                            <li className="post-category"><span>Kentsel Dönüşüm</span></li>
                                        </ul>
                                    </div>
                                    <div className="sx-post-title ">
                                        <h3 className="post-title">YARISI BİZDEN'DE MERAK EDİLEN SORULAR VE YANITLARI</h3>
                                    </div>
                                    <div className="sx-post-text">
                                        <p>Çevre, Şehircilik ve İklim Değişikliği Bakanlığı, İstanbul'da kentsel dönüşümü hızlandıracak Yarısı Bizden kampanyasında destek tutarlarının artırılmasının ardından merak edilen soruları tanıtım filmiyle yanıtladı.</p>
                                        
                                        <p>Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'na bağlı Kentsel Dönüşüm Başkanlığı koordinesinde başlatılan ve İstanbul'un tüm ilçelerini kapsayan Yarısı Bizden kampanyası kapsamında vatandaşlara ev ve iş yerlerinin dönüşümü için hibe, kredi ve taşınma yardımını kapsayan destek ödemeleri yapılıyor. 2023 yılında başlatılan kampanyadan riskli konut sahiplerinin tümü faydalanabiliyor. Çevre, Şehircilik ve İklim Değişikliği Bakanı Murat Kurum, 23 Nisan'da meydana gelen 6,2 büyüklüğündeki depremin ardından hasarlı tüm konut sahiplerinin de bu kampanya kapsamına alınacağını açıkladı.</p>

                                        <h4 className="m-b20">1 KONUT İÇİN 1 MİLYON 875 BİN TL DESTEK</h4>
                                        <p>Kampanya kapsamında her bir konut için 875 bin TL hibe, 875 bin TL kredi ve 125 bin TL taşınma desteği veriliyor. Bu şekilde Bakanlığın her bir konut için sağladığı 1 milyon 875 bin TL'lik finansman desteğinden faydalanan vatandaşlar evlerini yüklenici firmalarla yeniden inşa ettirebiliyor. Hak sahibinin diğer her bir konutu için ise 1 milyon 750 bin TL kredi imkanı sunuluyor. İlk yıl faiz uygulanmayan kredi geri ödemeleri, yapı ruhsatı alındıktan 2 yıl sonra başlıyor ve 10 yıl vadeye yayılıyor.</p>

                                        <h4 className="m-b20">BÜYÜK DÖNÜŞÜMLERDE TOKİ VE EMLAK KONUT DA DEVREDE</h4>
                                        <p>Yine Yarısı Bizden Kampanyası kapsamında alan bazlı büyük dönüşümlerde (siteler vs.) ise bir konut için 875 bin TL'lik hibe desteği sağlanıyor. İnşaatları TOKİ ya da Emlak Konut GYO üstleniyor. Hibe tutarı bina maliyetinden düşürülüyor, arta kalan borç ise yine uzun vadeli uygun ödeme koşullarıyla taksitlendiriliyor.</p>

                                        <h4 className="m-b20">İŞ YERLERİNE DE DESTEK SAĞLANIYOR</h4>
                                        <p>Aynı koşullarda hak sahibinin bir dükkanı/iş yeri için 437 bin 500 TL hibe ve 437 bin 500 TL kredi, desteği sağlanıyor. Hak sahibinin diğer her bir dükkan için 875 bin TL kredi imkanı sunuluyor.</p>

                                        <h4 className="m-b20">İSTANBUL'DA 62 BİN KONUT YARISI BİZDEN İLE DÖNÜŞÜYOR</h4>
                                        <p>İstanbul'da 21 bin ev ve iş yerinin Yarısı Bizden ile inşası sürüyor. 41 bin konut için de proje süreci devam ediyor. 2012 yılından bu yana İstanbul'da kentsel dönüşüm ile 923 bin bölüm yeniden inşa edildi. Yaklaşık 209 bin bağımsız bölümün dönüşüm süreci devam ediyor.</p>

                                        <h4 className="m-b20">16 SORUDA İSTANBUL İÇİN YARISI BİZDEN KAMPANYASI</h4>
                                        
                                        <div className="faq-1">
                                            <div className="faq-list">
                                                <div className="sx-accordion acc-bg-gray" id="accordion5">
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head acc-actives">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseOne5" data-parent="#accordion5">
                                                                    1-Kimler faydalanabilir?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseOne5" className="acod-body collapse show">
                                                            <div className="acod-content p-a15">
                                                                <p>İstanbul'un 39 ilçesinde riskli yapı sahiplerinin tümü kampanyadan faydalanabilir.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseTwo5" className="collapsed" data-parent="#accordion5">
                                                                    2-Proje ön şartları nelerdir?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseTwo5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Yeni projedeki yapı (otopark ve sığınak hariç), eski yapının bir buçuk katı büyüklüğünü geçmemeli.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseThree5" className="collapsed" data-parent="#accordion5">
                                                                    3-"Ev/iş yerimin riskli olup olmadığını nasıl öğrenebilirim?"
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseThree5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Bakanlığa bağlı lisanslı kuruluşlara karot örneği baktırılarak risk durumu tespit edilir.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseFour5" className="collapsed" data-parent="#accordion5">
                                                                    4-Yarısı Bizden'e nasıl başvuru yapılır?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseFour5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>e-Devlet başvurusuna gerek duyulmaz. Kat irtifakı kurulduktan sonra hak sahibi tespiti yaptırmak üzere ilçe belediyesine başvurur. Bakanlıkça belirlenen randevu gününde hak sahibi ile hibe taahhütnamesi ve kredi sözleşmesi imzalanır.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseFive5" className="collapsed" data-parent="#accordion5">
                                                                    5-TOKİ ve Emlak Konut inşaat desteği veriyor mu?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseFive5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Bina yerine alan/ada bazlı site benzeri büyük dönüşümlerde tam uzlaşma sağlanması halinde Kentsel Dönüşüm Başkanlığı, TOKİ ve Emlak Konut iş birliği ile destek sağlanır.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseSix5" className="collapsed" data-parent="#accordion5">
                                                                    6-Alan bazlı büyük dönüşümde hangi kolaylıklar sağlanır?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseSix5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>875 bin TL'lik hibe, TOKİ ya da Emlak Konut ile de inşa desteği verilir.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseSeven5" className="collapsed" data-parent="#accordion5">
                                                                    7-Alan bazlı dönüşümde geri ödeme nasıl yapılır?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseSeven5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Hibe tutarı bina maliyetinden düşürülür arta kalan borç ise uzun vadeli uygun ödeme koşullarıyla taksitlendirilir.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseEight5" className="collapsed" data-parent="#accordion5">
                                                                    8-Yüklenici firma ile dönüşümde her konut/iş yeri için ne kadar destek verilir?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseEight5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Hak sahibinin bir konutu için 875 bin TL hibe ve 875 bin TL kredi, hak sahibinin bir dükkanı için 437 bin 500 TL hibe ve 437 bin 500 TL kredi.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseNine5" className="collapsed" data-parent="#accordion5">
                                                                    9-İlk konut/iş yeri için Yarısı Bizden desteği alan vatandaşlar diğer ev/ iş yerleri için de kampanyadan faydalanabilir mi?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseNine5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Hak sahipleri bir konut için verilen 1 milyon 875 bin TL'lik desteğin ardından diğer her bir konutu için 1 milyon 750 bin TL kredi imkanından faydalanabilir. Bir iş yeri için 1 milyon TL dönüşüm desteğini alan hak sahibi diğer her bir dükkanı için ise 875 bin TL kredi desteğinden yararlanabilir.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseTen5" className="collapsed" data-parent="#accordion5">
                                                                    10-Ödeme hak sahibine mi yükleniciye mi yapılır?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseTen5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Bina bazlı dönüşümde ödemeler hak sahipleri adına yükleniciye yapılır.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseEleven5" className="collapsed" data-parent="#accordion5">
                                                                    11-Ödeme ne zaman ve nasıl yapılır?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseEleven5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>İş başlayınca yüzde 30, taşıyıcı sistemin bitiminde yüzde 30, sıva aşamasında yüzde 30, yapı kullanım izin belgesi alındığında yüzde 10 oranında ödemeler yapılır.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseTwelve5" className="collapsed" data-parent="#accordion5">
                                                                    12-Tahliye/taşınma desteği ne kadar?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseTwelve5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Tahliye desteği tek seferde 125 bin TL olarak ödenir.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseThirteen5" className="collapsed" data-parent="#accordion5">
                                                                    13-Tahliye desteğinden kiracılar da faydalanabilir mi?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseThirteen5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Daire/iş yerinde oturan kiracıysa kiracıya, değilse ev sahibine ödenir.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseFourteen5" className="collapsed" data-parent="#accordion5">
                                                                    14-Otopark ve sığınak yapınca hak kaybı olur mu?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseFourteen5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Otopark ve sığınak alanları inşaat alanı metrekaresinin dışında tutulur.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseFifteen5" className="collapsed" data-parent="#accordion5">
                                                                    15-Kredi geri ödemeleri ne zaman başlar?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseFifteen5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Yapı ruhsatının alınmasından 2 yıl sonra başlar. 10 yıla kadar vade uygulanır. Ödemenin başladığı ilk yıl faiz uygulanmaz. Sonraki yıllar Tüketici Fiyat Endeksi (TÜFE) oranının yarısı kadar güncelleme yapılır.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="panel sx-panel">
                                                        <div className="acod-head">
                                                            <h4 className="acod-title">
                                                                <a data-toggle="collapse" href="#collapseSixteen5" className="collapsed" data-parent="#accordion5">
                                                                    16-Kredi için gelir şartı aranır mı?
                                                                    <span className="indicator"><i className="fa fa-plus" /></span>
                                                                </a>
                                                            </h4>
                                                        </div>
                                                        <div id="collapseSixteen5" className="acod-body collapse">
                                                            <div className="acod-content p-a15">
                                                                <p>Hak sahiplerine kredi verilirken gelir ve kredi puanına bakılmaz.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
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

export default BlogSingle;