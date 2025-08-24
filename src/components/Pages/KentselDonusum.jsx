import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';

var bnrimg = require('./../../images/Homepage Kentsel Dönüsüm Photos/01.jpg');

class KentselDonusum extends React.Component {
    render() {
        return (
            <>
                <Header4 />
                <div className="page-content">
                    <Banner title="Kentsel Dönüşüm" pagename="Kentsel Dönüşüm" description="İstanbul'da Kentsel Dönüşümün Önemi ve Geleceğimiz" bgimage={bnrimg} />
                    
                    {/* SECTION CONTENTG START */}
                    <div className="section-full p-t80 p-b80 inner-page-padding">
                        <div className="container">
                            <div className="faq-1">
                                {/* TITLE START */}
                                <div className="section-head">
                                    <div className="sx-separator-outer separator-left">
                                        <div className="sx-separator bg-white bg-moving bg-repeat-x" style={{ backgroundImage: 'url(images/background/cross-line2.png)' }}>
                                            <h3 className="sep-line-one">Kentsel Dönüşüm</h3>
                                        </div>
                                    </div>
                                </div>
                                {/* TITLE END */}
                                <div className="row">
                                    <div className="col-md-6 faq-list">
                                        {/* Sol taraf - Açıklama metinleri */}
                                        <div>
                                            <h4>Kentsel Dönüşüm Nedir?</h4>
                                            <p>Kentsel dönüşüm, sadece eski yapıların yenilenmesi değil, şehirlerimizin geleceğe hazırlanmasıdır. Eka Mimarlık & Mühendislik olarak, depreme dayanıklı, modern ve zamanında teslim edilen çözümler sunuyoruz.</p>
                                        </div>
                                        <div>
                                            <h4>Neden Kentsel Dönüşüm Gerekli?</h4>
                                            <p>İstanbul'da 6.4 milyon bağımsız birimin yaklaşık %70'i 2000 yılı öncesinde inşa edilmiştir. Bu yapılar günümüz deprem yönetmeliklerine uygun değildir ve can güvenliği açısından büyük tehlike oluşturmaktadır.</p>
                                        </div>
                                        <div>
                                            <h4>EKA'nın Sunduğu Hizmetler</h4>
                                            <p>Risk analizi, teknik raporlama, yasal süreç danışmanlığı, mimari ve statik proje tasarımı, anahtar teslim kentsel dönüşüm projeleri sunuyoruz.</p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        {/* Sağ taraf - Accordion */}
                                        <div className="sx-accordion acc-bg-gray" id="accordion5">
                                            <div className="panel sx-panel">
                                                <div className="acod-head acc-actives">
                                                    <h4 className="acod-title">
                                                        <a data-toggle="collapse" href="#collapseOne5" data-parent="#accordion5">
                                                            Kentsel Dönüşüm Süreci Nasıl İşler?
                                                            <span className="indicator"><i className="fa fa-plus" /></span>
                                                        </a>
                                                    </h4>
                                                </div>
                                                <div id="collapseOne5" className="acod-body collapse show">
                                                    <div className="acod-content p-a15">
                                                        <p>Kentsel dönüşüm süreci, bina sakinlerinin ortak kararı ile başlar. Eka Mimarlık & Mühendislik olarak, uzun yıllara dayanan deneyimimiz ve teknik uzmanlığımızla, mühendislik ve mimarlık prensiplerine, güncel yönetmeliklere uygun güvenli ve modern projeler üretiyoruz.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="panel sx-panel">
                                                <div className="acod-head">
                                                    <h4 className="acod-title">
                                                        <a data-toggle="collapse" href="#collapseTwo5" className="collapsed" data-parent="#accordion5">
                                                            Hangi Bölgeler Risk Altında?
                                                            <span className="indicator"><i className="fa fa-plus" /></span>
                                                        </a>
                                                    </h4>
                                                </div>
                                                <div id="collapseTwo5" className="acod-body collapse">
                                                    <div className="acod-content p-a15"><p>Bilim insanları, olası büyük bir depremde en çok zarar görebilecek bölgelerin başında Avcılar, Zeytinburnu, Fatih, Küçükçekmece, Kadıköy ve Üsküdar gibi ilçeleri gösteriyor. Bu nedenle kentsel dönüşüm bir tercih değil, bir zorunluluktur.</p></div>
                                                </div>
                                            </div>
                                            <div className="panel sx-panel">
                                                <div className="acod-head">
                                                    <h4 className="acod-title">
                                                        <a data-toggle="collapse" href="#collapseThree5" className="collapsed" data-parent="#accordion5">
                                                           Kentsel Dönüşümün Faydaları Nelerdir?
                                                            <span className="indicator"><i className="fa fa-plus" /></span>
                                                        </a>
                                                    </h4>
                                                </div>
                                                <div id="collapseThree5" className="acod-body collapse">
                                                    <div className="acod-content p-a15"><p>Deprem güvenliği, enerji verimliliği, yaşam konforu ve ekonomik değer artışı sağlar. Yeni yapılar güncel deprem yönetmeliklerine uygun olarak inşa edilir ve çevre dostu, düşük enerji tüketen modern binalar olur.</p></div>
                                                </div>
                                            </div>
                                            <div className="panel sx-panel">
                                                <div className="acod-head">
                                                    <h4 className="acod-title">
                                                        <a data-toggle="collapse" href="#collapseFour5" className="collapsed" data-parent="#accordion5">
                                                            Proje Süresi Ne Kadar?
                                                            <span className="indicator"><i className="fa fa-plus" /></span>
                                                        </a>
                                                    </h4>
                                                </div>
                                                <div id="collapseFour5" className="acod-body collapse">
                                                    <div className="acod-content p-a15"><p>Proje süresi, binanın büyüklüğüne ve karmaşıklığına göre değişir. Genellikle 12-24 ay arasında tamamlanır. Eka olarak zamanında teslim garantisi veriyoruz ve süreç boyunca düzenli bilgilendirme yapıyoruz.</p></div>
                                                </div>
                                            </div>
                                            <div className="panel sx-panel">
                                                <div className="acod-head">
                                                    <h4 className="acod-title">
                                                        <a data-toggle="collapse" href="#collapseFive5" className="collapsed" data-parent="#accordion5">
                                                            İlk Görüşmede Ne Gerekli?
                                                            <span className="indicator"><i className="fa fa-plus" /></span>
                                                        </a>
                                                    </h4>
                                                </div>
                                                <div id="collapseFive5" className="acod-body collapse">
                                                    <div className="acod-content p-a15">
                                                    <p>Binanın tapu bilgileri, mevcut projeleri, bina sakinlerinin iletişim bilgileri ve varsa mevcut teknik raporlar yeterlidir. Eka ekibi ilk görüşmede detaylı analiz yaparak size özel çözüm önerileri sunar.</p>
                                                    </div>
                                                </div>
                                            </div>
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

export default KentselDonusum;
