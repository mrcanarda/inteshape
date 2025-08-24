import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';

var bnrimg = require('./../../images/Blog Hero.JPG');
var bgimg1 = require('./../../images/background/cross-line2.png');

class BlogSingleMimarlarOdasi extends React.Component {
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
                                            <img className="img-responsive" src="/assets/media/images/mimarlar odasi .png" alt="Mimarlar Odası"/>
                                        </div>
                                    </div>
                                    <div className="sx-post-meta  m-t20">
                                        <ul>
                                            <li className="post-date"><strong>19 </strong> <span>Ağustos 2025</span> </li>
                                            <li className="post-category"><span>Meslek</span></li>
                                        </ul>
                                    </div>
                                    <div className="sx-post-title ">
                                        <h3 className="post-title">Kamuda Ataması Yapılmayan Mimarlar İçin Çok Yönlü Çalışma Başlatıldı</h3>
                                    </div>
                                    <div className="sx-post-text">
                                        <p><strong>2019 yılı dahil, bugüne kadar kamuya sadece 182 mimar alımı yapıldı</strong></p>
                                        
                                        <p>Mimarlar Odası Ankara Şubesi, kamuda görev almak isteyen, ancak ataması yapılmayan meslektaşlarının sorunlarına çözüm önerileri getirmek amacıyla çok yönlü çalışma başlattı.</p>

                                        <p>Konuya ilişkin açıklama yapan Mimarlar Odası Ankara Şube Başkanı Derya Başyılmaz, şunları söyledi:</p>

                                        <p>"Yapı tasarımının ve mimarlık etkinliklerinin toplum yararı gözetilerek, bilim ve tekniğin gereklerine, yasal kurallara, mesleki davranış ilkelerine uygun olarak yerine getirilmesi, yapı tasarım ve üretim denetimde hayati önem taşımaktadır. Kamu yararını esas alacak, sağlıklı bir kent ve yapılı çevre oluşturmak için kamu kurum ve kuruluşlarındaki ilgili alanlarda mimar istihdamına her zamankinden çok daha fazla ihtiyaç vardır. Ancak kamuya yetersiz sayıda mimar alımı yapılmaktadır. Türkiye'de her yıl yaklaşık 6 bin mimar mezun oluyor. Büyük çoğunluğu piyasa şartlarından dolayı iş bulmakta zorluk yaşıyor. Kamuda atama engeline takılıyor. Kamu kurumlarında ve yerel yönetimlerde meslektaşlarımızın sayısı yok denecek az. Buna rağmen proje ve iş yükü çok fazla. Genç meslektaşlarımızın istihdam sorunu acil olarak çözülmelidir ve kamuda mimar istihdamı artırılmalıdır. 2019 yılı dahil, bugüne kadar kamuya sadece 182 mimar alımı yapıldı."</p>

                                        <h4 className="m-b20">Mimarlık, başka bir meslek alanı ile ikame edilebilecek bir uzmanlık değildir</h4>
                                        <p>Başyılmaz, devlet ve yerel yönetim personel alım kadrolarına "zabıta" unvanı adı altında mimar alımlarının yapıldığını da bildirdi.</p>
                                        
                                        <p>Başyılmaz, sözlerine şöyle devam etti:</p>
                                        
                                        <p>"Son olarak bugün Gaziantep Şehitkamil Belediyesi personel alımı duyurusu yapmıştır. Gaziantep Şehitkamil Belediyesi, bünyesinde 657 sayılı Devlet Memurları Kanunu'na tabi olarak zabıta memuru olarak istihdam edilmek üzere, mimar alımı yapacağına ilişkin personel ilanı yayınlamıştır. Yozgat, Sorgun Belediyesi de geçtiğimiz günlerde, yine bünyesinde 657 sayılı Devlet Memurları Kanunu'na tabi olarak zabıta memuru olarak istihdam edilmek üzere, mimar alımı yapacağına ilişkin personel ilanı vermiştir. Ne yazık ki bu örnekler her geçen gün artmaktadır. Mimarlık, başka bir meslek alanı ile ikame edilebilecek bir uzmanlık değildir. Mimarlık disiplinini 'zabıta' kadrosu altında tanımlamak, hem meslekler arası sınırları belirsizleştirmekte hem de kamu yönetiminin işlevini yitirmesine neden olacaktır. Mimar ve mühendislerin uzmanlıkları işlevsiz hale getirilmekte ve kamu yönetiminde liyakat ilkesi zedelenmektedir."</p>

                                        <h4 className="m-b20">Kamuda büyük bir oranda mimar kadrosuna ihtiyaç var</h4>
                                        <p>Başyılmaz şunları kaydetti:</p>
                                        
                                        <p>"Mimarlar Odası Ankara Şubesi olarak, kamu kurumlarında görev almak isteyen ancak ataması yapılmayan meslektaşlarımızın yaşadığı sorunlara çözüm önerileri geliştirmek için 'Kamuda Mimar İstihdamı Komisyonu'nu kurduk, uzun süredir de çalışmalarımıza devam ediyoruz. Bu kapsamda örgütlenme çalışmalarına devam ederken, kamuda mimar istihdamını artırmak için resmi makamlarla görüşmelerimizi sürdürüyoruz. Ankara Milletvekili, TBMM Dışişleri Komisyon Başkanı Fuat Oktay'ı ziyaret ettik. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı Mesleki Hizmetler Genel Müdürü Banu Aslan ile Gaziantep Milletvekili Derya Bakbakla da bu konuda istişarelerde bulunduk. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı deprem ve afetler sebebiyle ülkemizde yaşanan büyük sıkıntılara yanıt ararken, kamuda büyük oranda mimar kadrosuna ihtiyaç olduğunu biliyoruz. Merkezi alım sistemi ile kadro açılmasını ve genç mimar üyelerimizin istihdam edilerek gelecek planlamasının yapılmasını önemsiyoruz. Tüm bunları görüşmemizde dile getirdik."</p>
                                        
                                        <p>Başyılmaz, "Resmi makamlarla görüşmelerimize ve çalışmalarımıza, kamuda ataması yapılmayan meslektaşlarımızın mağduriyetleri giderilene kadar ve mesleğimiz hak ettiği statüye kavuşana kadar devam edeceğiz. Mimarlar Odası Ankara Şubesi olarak kamu kurumlarının adil bir şekilde mimar alımı yapmasını talep ediyoruz." diye konuştu.</p>

                                        <h4 className="m-b20">Meslektaşlarımızın kamu istihdamının ve mesleki güvencelerinin sağlanması için çalışmalarımızı sürdürüyoruz</h4>
                                        <p>Başyılmaz, "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı başta olmak üzere, Kültür ve Turizm Bakanlığı, Millî Eğitim Bakanlığı, Gençlik ve Spor Bakanlığı, Ulaştırma ve Altyapı Bakanlığı, İçişleri Bakanlığı, Tarım ve Orman Bakanlığı, Enerji ve Tabii Kaynaklar Bakanlığı, Millî Savunma Bakanlığı, Çalışma ve Sosyal Güvenlik Bakanlığı, Sağlık Bakanlığı, Sanayi ve Teknoloji Bakanlığı, Hazine ve Maliye Bakanlığı, Aile ve Sosyal Hizmetler Bakanlığı merkez ve taşra teşkilatları, yerel yönetimler ve ilgili kamu kurumlarıyla görüşmeler yaparak kadro taleplerini iletmeye devam edeceğiz. Özellikle KPSS'ye girerek kamu kurumlarında görev almak isteyen ancak atanamayan genç mimarlarımızın yaşadığı mağduriyetler, mesleğimizin geleceği adına da ciddi bir sorun haline gelmiştir. Meslektaşlarımızın kamu istihdamının ve mesleki güvencelerinin sağlanması için çalışmalarımızı sürdürüyoruz," diye konuştu.</p>

                                        <p>Başyılmaz, şunları dile getirdi:</p>
                                        
                                        <p>"Bilindiği üzere kamu personeli alımlarında kullanılan 4001 kodu, herhangi bir lisans mezunu adayın başvurabildiği bir kodlamadır. Mimarlar Odası Ankara Şubesi olarak bu alımlara prensipte bir itirazımız bulunmamaktadır. Ancak uygulamada, 4001 kodu ile farklı unvanlarda (zabıta vb. gibi) atanan mimarlık mezunlarının fiilen mimarlık hizmeti yürütmelerine rağmen, maaş ve özlük haklarının mimar kadrosu üzerinden tanımlanmaması ciddi bir sorun oluşturmaktadır. Bu durum mesleğimizin değerini zedelemekte, meslektaşlarımızın emeğini karşılıksız bırakmaktadır. Mimarlık özel uzmanlık gerektiren bir meslek olup, istihdamın yalnızca mimarlık kadroları üzerinden yapılması elzemdir. Bu nedenle, merkezi yerleştirmeler ve açıktan alımlarda mimarlık mesleğine özgü kadroların artırılması yönündeki talebimizi bir kez daha vurguluyoruz."</p>
                                        
                                        <p>Başyılmaz başta kamu kurum ve kuruluşları olmak üzere; kamu hizmeti yapan kurum ve şirketlerde mimar istihdamının zorunlu hale getirilmesi gerektiğini de vurguladı.</p>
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

export default BlogSingleMimarlarOdasi;
