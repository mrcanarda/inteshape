import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';

var bnrimg = require('./../../images/Blog Hero.JPG');
var bgimg1 = require('./../../images/background/cross-line2.png');

class BlogSingleTarihiYarimada extends React.Component {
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
                                            <img className="img-responsive" src="/assets/media/images/Tarihi Yarımada.png" alt="Tarihi Yarımada Ulaşım"/>
                                        </div>
                                    </div>
                                    <div className="sx-post-meta  m-t20">
                                        <ul>
                                            <li className="post-date"><strong>21 </strong> <span>Ağustos 2025</span> </li>
                                            <li className="post-category"><span>Ulaşım</span></li>
                                        </ul>
                                    </div>
                                    <div className="sx-post-title ">
                                        <h3 className="post-title">Tarihi Yarımada'da Ulaşımda Yeni Dönem</h3>
                                    </div>
                                    <div className="sx-post-text">
                                        <p>İBB, Tarihi Yarımada'da kapsamlı bir Ulaşım Eylem Planı hazırladı. Plan, toplu ulaşım önceliklendirilmesini, özel araçların sınırlandırılmasını, bisiklet ve yaya dostu alanlarla karbon salımını azaltmayı hedefliyor. Plana göre; Sirkeci Harem arabalı vapur hattı Yenikapı'ya taşınacak, Sultanahmet çevresi yaya bölgesi ilan edilecek, otobüs öncelikli şeritler açılacak. İBB Genel Sekreter Yardımcısı Doç. Dr. Pelin Alpkökin, Tarihi Yarımada Ulaşım Eylem Planıyla ilgili açıklamalarda bulundu.</p>
                                        
                                        <p>İstanbul Büyükşehir Belediyesi (İBB), Paris İklim Anlaşması ve İstanbul'un 2050 karbon nötr hedefi doğrultusunda Tarihi Yarımada için özel bir ulaşım stratejisi geliştirdi. 2021 İklim Değişikliği Eylem Planı ve 2022 Sürdürülebilir Kentsel Ulaşım Planı ile uyumlu bu plan, bölgenin kültürel ve doğal mirasını korurken, ulaşımda sürdürülebilirliği ön planda tutuyor. İBB Genel Sekreter Yardımcısı Doç. Dr. Pelin Alpkökin, Tarihi Yarımada Ulaşım Eylem Planıyla ilgili açıklamalarda bulundu.</p>

                                        <h4 className="m-b20">"Tarihi Yarımadaya Hakkını İade Edeceğiz"</h4>
                                        <p>Alpkökin, İstanbul'un diğer megakentlerden farklı olarak çok özel bir tarihi dokusu olduğunu ifade ederek sözlerini şöyle sürdürdü:</p>
                                        
                                        <p>"Bizim tüm İstanbul için bir ulaşım vizyonumuz var. Megakentin hareketliliği için zaten gerekli yatırım ve çalışmaları yapıyoruz. Ancak tüm bu çalışmalar içerisinde en önemlisi Tarihi Yarımada ulaşım vizyonu. Tarihi Yarımada'daki sorunu yalnızca ulaşım sorunu olarak görmüyoruz. Dünyanın önemli turistik bölgelerinde yaya, hiçbir zaman ikinci planda olmaz. Biz de bunu Tarihi Yarımada Ulaşım Eylem Planı ile sağlayacağız. Tarihi Yarımada'ya hakiki hakkını iade etme vizyonu bu aslında. Burada hedefimiz, araç yoğunluğunu ve otopark kirliliğini azaltmak, yaya alanlarını genişletmek ve tur otobüsleri gibi turistik hareketliliği düzenleyerek bu bölgeyi uluslararası standartlara taşımak."</p>

                                        <h4 className="m-b20">"Yol Haritası Paydaşlarla Beraber Oluşturuldu"</h4>
                                        <p>Alpkökin, çalışmanın uzun soluklu ve çok paydaşlı olduğunu belirterek şunları ekledi: "Bu vizyonun ortaya çıkış noktalarından biri de Sayın Başkanımız Ekrem İmamoğlu'nun vizyonuyla, 2019'da Kophenhag'da imzalanan Paris Anlaşması'dır. 2030'da karbon salımını azaltmak, 2050'de ise karbon nötr bir İstanbul hedefiyle yola çıktık. Tüm paydaşlarımızla birlikte Tarihi Yarımada için bizi bu hedefe taşıyacak yol haritasını oluşturduk."</p>

                                        <h4 className="m-b20">Otobüs Öncelikli Şerit</h4>
                                        <p>Çalışmaların aşama aşama hayata geçirileceğini ifade eden Alpkökin, "Pilot bölgelerle beraber hayata geçireceğimiz projelerimiz var. Bunlardan biri otobüs öncelikli şeritler olacak. Böylece İstanbul'a, Tarihi Yarımada'ya gelen misafirlerimizi toplu ulaşım kullanmaya teşvik edeceğiz. Trafiğin içine girmeyen daha hızlı bir yolculuk imkanı sağlayan otobüs yolculuğu daha cazip olacaktır" dedi.</p>
                                        
                                        <p>İlk etapta pilot bölge olan Vatan Caddesi'nde uygulanacak otobüs öncelikli şerit uygulaması sayesinde, hem trafik sıkışıklığı azalacak hem de toplu ulaşımın verimliliği artacak. Vezneciler-Edirnekapı ve Fevzipaşa Caddesi'nde de çalışmalar devam ediyor. Fevzipaşa Caddesi'nde planlanan otobüs şeridi, Edirnekapı'da raylı sistemle entegre edilecek.</p>

                                        <h4 className="m-b20">Sirkeci Arabalı Vapur Hattı Yenikapı'ya Taşınacak</h4>
                                        <p>Planlama kapsamında, Tarihi Yarımada'nın önemli ulaşım akslarından biri olan Sirkeci–Harem arabalı vapur hattının Sirkeci iskelesi Yenikapı'ya taşınacak. Böylece Sirkeci bölgesi araç trafiğinden arındırılacak ve tur otobüslerinin indirme-bindirme noktası olarak turizme hizmet eden bir merkez olacak. Alpkökin, arabalı vapur iskelesinin Yenikapı'ya taşımasıyla, Sirkeci'den Sultanahmet bölgesine turistik shuttle hatların da hizmete gireceğini belirtti.</p>

                                        <h4 className="m-b20">Alibeyköy'e Yeni P+D Otoparkı Kurulacak</h4>
                                        <p>Ulaşım Planına göre, özel araç trafiğini kontrol altına almak ve toplu ulaşımı teşvik etmek amacıyla Tarihi Yarımada'da P+D (Park Et Devam Et) otoparklarının sayısı artırılacak. Mevcut Yenikapı ve Feshane otoparklarına ek olarak Alibeyköy'de yeni bir P+D otoparkı hizmete girecek. Böylece sürücüler araçlarını bu noktalarda bırakıp toplu ulaşım araçlarına geçiş yapabilecek.</p>

                                        <h4 className="m-b20">Yaya ve Bisiklet Dostu Alanlar Artacak</h4>
                                        <p>Plan, Tarihi Yarımada'nın yaya hareketliliğini artırmaya odaklanıyor. Sarayburnu ve Cankurtaran bölgesindeki oteller çevresi özel araçlardan arındırılarak, yaya erişimi güçlendirilecek. Ayrıca yaya dostu sokaklar ve trafik sakinleştirme uygulamaları ile özellikle okul çevrelerinde güvenlik ve konfor artırılacak. Turistik yaya ve bisiklet güzergahlarıyla aktif ulaşım da desteklenecek.</p>

                                        <h4 className="m-b20">Deniz Ulaşımı ve Raylı Sistem Hatlarında Güçlendirme</h4>
                                        <p>Kabataş Transfer Merkezi ile deniz ulaşımı daha da güçlendirilirken, Bağcılar-Kabataş (T1) ve Sirkeci-Kazlıçeşme (U3) raylı sistemlerinde ek seferler düzenlenecek. Haliç'te planlanan turizm odaklı Hop-on Hop-off deniz hattı da turistik deneyimi artıracak.</p>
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

export default BlogSingleTarihiYarimada;
