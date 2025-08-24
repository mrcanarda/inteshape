import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import Projects6 from './../Elements/Projects6';
import ReactPlayer from 'react-player';

var bnrimg = '/assets/media/images/ProjectDetailsPhoto.jpg';

// Proje detayları - her proje için ayrı bilgiler
const projectDetails = {
    'bkm-mutfak-maslak': {
        title: 'BKM Mutfak – Maslak',
        category: 'Restoranlar',
        mainTitle: 'Restoran & Sosyal Alan Yeniden İşlevlendirme',
        description: 'UNIQ Hall bünyesinde uzun süredir atıl durumda bulunan 1.100 m²\'lik BKM Mutfak Cafe & Restaurant, EKA Mimarlık & Mühendislik ekibi tarafından modern bir yaklaşımla yeniden işlevlendirilerek hayata döndürüldü.',
        longDescription: 'Proje kapsamında mevcut yapının detaylı analizi yapılarak fonksiyonel kullanım senaryoları geliştirildi. İç ve dış mekânlar, günümüz sosyal ve kültürel ihtiyaçlarına cevap verecek şekilde yeniden tasarlandı. Uygulama süreci, mimari konseptin özüne sadık kalınarak titizlikle yürütüldü. EKA Mimarlık & Mühendislik, bu proje ile kültür ve sanatın buluşma noktası olan BKM Mutfak\'a yeniden hayat kazandırarak, ruhuna uygun dinamik ve sosyal bir buluşma alanı oluşturdu.',
        date: 'Mart 2024',
        client: 'BKM Restoran Grubu',
        projectType: 'Restoran & Sosyal Alan Yeniden İşlevlendirme',
        location: 'UNIQ Hall, Maslak – İstanbul',
        year: '2024',
        area: '1.100 m²',
        images: [
            require('./../../images/Proje Details/BKM Mutfak-Maslak/01.jpg'),
            require('./../../images/Proje Details/BKM Mutfak-Maslak/02.jpg'),
            require('./../../images/Proje Details/BKM Mutfak-Maslak/03.jpg'),
            require('./../../images/Proje Details/BKM Mutfak-Maslak/04.jpg'),
            require('./../../images/Proje Details/BKM Mutfak-Maslak/05.jpg'),
            require('./../../images/Proje Details/BKM Mutfak-Maslak/06.jpg')
        ]
    },
    'barbaros-54': {
        title: 'Barbaros 54 – Kentsel Dönüşüm Projesi',
        category: 'Kentsel Dönüşüm',
        mainTitle: 'Anahtar Teslim Kentsel Dönüşüm',
        description: 'Barbaros 54 projesi, EKA Mimarlık & Mühendislik tarafından yürütülen kapsamlı anahtar teslim kentsel dönüşüm projelerinden biridir. Depreme dayanıksız olduğu tespit edilen mevcut yapının yıkılarak, aynı arsa üzerinde güvenli, modern ve konforlu bir yaşam alanı oluşturulması hedeflenmiştir.',
        longDescription: 'Proje kapsamında mevcut binanın teknik analizleri ve risk raporları titizlikle hazırlanmıştır. Yeni yapı, güncel deprem yönetmeliklerine uygun şekilde tasarlanmıştır. Mimari, statik, mekanik ve elektrik projeleri, entegre bir planlama yaklaşımıyla hazırlanmıştır. Tüm uygulama süreçleri, EKA Mimarlık & Mühendislik\'in uzman kadrosu tarafından sahada eksiksiz bir şekilde yönetilmiştir. Barbaros 54 projesi, yalnızca yeni bir bina değil; güvenli, sürdürülebilir ve modern bir yaşam alanı inşa ederek kullanıcılarına yeni bir başlangıç sunmuştur.',
        date: 'Ocak 2024',
        client: 'Barbaros Mahallesi Sakinleri',
        projectType: 'Anahtar Teslim Kentsel Dönüşüm',
        location: 'Barbaros, İstanbul',
        year: '2024',
        images: [
            require('./../../images/Proje Details/Barbaros 54/1.png'),
            require('./../../images/Proje Details/Barbaros 54/2.png'),
            require('./../../images/Proje Details/Barbaros 54/3.png'),
            require('./../../images/Proje Details/Barbaros 54/4.png'),
            require('./../../images/Proje Details/Barbaros 54/5.png')
        ]
    },
    'riva-263': {
        title: 'Riva 263 – Müstakil Villa Projesi',
        category: 'Konutlar',
        mainTitle: 'Özel Konut Tasarımı & Uygulama',
        description: 'Riva 263 projesi, EKA Mimarlık & Mühendislik tarafından tasarlanıp sahada eksiksiz bir şekilde uygulanan, 4 oda, 1 salon, mutfak ve 3 banyodan oluşan modern bir müstakil villa projesidir.',
        longDescription: 'Doğa ile bütünleşik mimarisi ve minimal tasarım anlayışıyla kullanıcılarına hem konforlu hem de huzurlu bir yaşam alanı sunmayı hedefler. Proje kapsamında akıllı ev sistemi altyapısı ile modern ve teknolojik bir yaşam standardı oluşturuldu. Yerden ısıtma sistemi sayesinde konforlu ve dengeli bir iç mekân iklimi sağlandı. Minimal tasarım prensipleri ile çağdaş, ferah ve işlevsel yaşam alanları oluşturuldu. Modern mimari anlayışı ve doğayla uyumlu yapı yaklaşımıyla, kullanıcı ihtiyaçlarına eksiksiz yanıt veren özel bir proje ortaya kondu.',
        date: 'Şubat 2024',
        client: 'Riva Gayrimenkul',
        projectType: 'Özel Konut Tasarımı & Uygulama',
        location: 'Riva, Beykoz – İstanbul',
        year: '2024',
        area: '383 m² arsa',
        images: [
            require('./../../images/Proje Details/Riva 263/01.jpg'),
            require('./../../images/Proje Details/Riva 263/02.jpg'),
            require('./../../images/Proje Details/Riva 263/03.jpg'),
            require('./../../images/Proje Details/Riva 263/04.jpg'),
            require('./../../images/Proje Details/Riva 263/05.jpg')
        ]
    },
    'riva-2093': {
        title: 'Riva 2093 – Özel Konut Projesi',
        category: 'Konutlar',
        mainTitle: 'Özel Konut Tasarımı & Uygulama',
        description: '"Yeni bir yuva, yeni bir hayat!" mottosuyla hayata geçirilen Riva 2093 projesi, EKA Mimarlık & Mühendislik ekibi tarafından arazinin keşfinden yaşamın başlamasına kadar tüm süreçleri kapsayacak şekilde titizlikle yürütüldü.',
        longDescription: 'Proje kapsamında ailenin ihtiyaçları doğrultusunda en uygun tasarım ilkeleri belirlendi. Mimari prensipler, estetik kaygılar ve depreme dayanıklılık esas alınarak yapı tasarlandı. Ruhsat süreci eksiksiz tamamlandı ve uygulama aşamasına geçildi. Sahada tüm detaylar çözümlenerek gelişen problemlere hızlı ve etkili çözümler üretildi. Malzeme seçimleri özenle yapılıp tedarik edildi, tüm ekipler arasında güçlü bir koordinasyon sağlandı. Son dokunuşlarla yapı, sıcak ve yaşanabilir bir yuva haline getirildi.',
        date: 'Ocak 2024',
        client: 'Riva Gayrimenkul',
        projectType: 'Özel Konut Tasarımı & Uygulama',
        location: 'Riva, Beykoz – İstanbul',
        year: '2024',
        area: '246 m²',
        images: [
            require('./../../images/Proje Details/Riva 2093/01.png'),
            require('./../../images/Proje Details/Riva 2093/02.png'),
            require('./../../images/Proje Details/Riva 2093/03.png'),
            require('./../../images/Proje Details/Riva 2093/04.png'),
            require('./../../images/Proje Details/Riva 2093/05.png'),
            require('./../../images/Proje Details/Riva 2093/06.png')
        ]
    },
    'emar-square-mall': {
        title: 'Emar Square Mall',
        category: 'Restoranlar',
        mainTitle: 'AVM İçi Restoran Tasarımında Yenilikçi Yaklaşım',
        description: 'Emar Square Mall içindeki restoran tasarımı, modern ticaret merkezi konseptine uygun, hem fonksiyonel hem de estetik açıdan mükemmel bir deneyim sunuyor.',
        longDescription: 'Bu restoran projesi, AVM içindeki konumu göz önünde bulundurularak tasarlandı. Misafir akışını optimize eden yerleşim planı, modern mutfak ekipmanları ve çekici görsel tasarım ile restoran, AVM ziyaretçilerinin tercih ettiği bir mekan haline geliyor.',
        date: 'Aralık 2023',
        client: 'Emar Square Mall',
        projectType: 'Restoran Tasarımı & İç Mimari',
        location: 'Emar Square Mall, İstanbul',
        year: '2023',
        images: [
            require('./../../images/Proje Details/Emar Square Mall/01.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/02.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/03.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/04.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/05.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/06.jpg')
        ]
    },
    'galliard-brasserie': {
        title: 'The Galliard Brasserie – Emaar Square Mall',
        category: 'Restoranlar',
        mainTitle: 'Restoran & Yapısal Uygulama',
        description: 'İstanbul Üsküdar\'da bulunan Emaar Square Mall\'da yer alan The Galliard Brasserie, EKA Mimarlık & Mühendislik tarafından proje ve uygulama süreçleri titizlikle yürütülerek hayata geçirildi.',
        longDescription: 'Proje kapsamında kaba ve ince inşaat uygulamaları, proje tasarımına tam uyumlu şekilde tamamlandı. Çelik konstrüksiyon projeleri hazırlanarak sahada eksiksiz bir şekilde uygulandı. Çelik asma kat ve çelik çatı kaplama çalışmaları başarıyla gerçekleştirildi. Ayrıca, Emaar Square Mall içerisinde yer alan The Galliard ve Huqqa restoranlarının çelik çatı ve cephe kaplama uygulamaları da EKA Mimarlık & Mühendislik tarafından tamamlandı. Bu proje ile birlikte, modern yapısal çözümler ve estetik detaylar bir araya getirilerek The Galliard Brasserie için işlevsel, konforlu ve göz alıcı bir mekân tasarımı ortaya konuldu.',
        date: 'Aralık 2023',
        client: 'Emaar Square Mall',
        projectType: 'Restoran & Yapısal Uygulama',
        location: 'Emaar Square Mall, Üsküdar – İstanbul',
        year: '2023',
        area: '500 m²',
        images: [
            require('./../../images/Proje Details/Emar Square Mall/01.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/02.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/03.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/04.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/05.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/06.jpg')
        ]
    },
    'gloria-jeans': {
        title: 'Gloria Jean\'s – Emaar Square Mall',
        category: 'Restoranlar',
        mainTitle: 'Kafe Uygulama & Koordinasyon',
        description: 'Emaar Square Mall bünyesinde yer alan, tasarımı Urban Mimarlık tarafından gerçekleştirilen 125 m²\'lik Gloria Jean\'s Cafe projesi, EKA Mimarlık & Mühendislik ekibi tarafından mimari tasarım ekibinin yönlendirmeleri doğrultusunda başarıyla hayata geçirildi.',
        longDescription: 'Proje kapsamında mimari tasarım ekibi tarafından hazırlanan uygulama projelerinin sahaya uyarlanması ve koordinasyonu gerçekleştirildi. Tüm mimari detaylar, eksiksiz ve titizlikle sahada uygulandı. Bitiş detayları, ana tasarıma tam uyumlu biçimde tamamlandı. Kaliteli uygulama süreci ve özenli koordinasyon sayesinde, Gloria Jean\'s projesi Emaar Square Mall içerisinde özgün tasarımı ve yüksek standartlı uygulama yaklaşımı ile dikkat çeken bir mekân olarak öne çıkmaktadır.',
        date: 'Kasım 2023',
        client: 'Gloria Jean\'s',
        projectType: 'Kafe Uygulama & Koordinasyon',
        location: 'Emaar Square Mall, Üsküdar – İstanbul',
        year: '2023',
        area: '125 m²',
        images: [
            require('./../../images/Proje Details/Emar Square Mall/01.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/02.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/03.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/04.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/05.jpg'),
            require('./../../images/Proje Details/Emar Square Mall/06.jpg')
        ]
    },
    'huqqabaz': {
        title: 'HuQQabaz – Hilltown AVM',
        category: 'Restoranlar',
        mainTitle: 'Restoran & Yapısal Uygulama',
        description: 'İstanbul Hilltown AVM\'de konumlanan 1.200 m²\'lik HuQQabaz Restoran projesi, EKA Mimarlık & Mühendislik tarafından tüm inşai süreçler ve iş organizasyonu kapsamlı bir şekilde yönetilerek başarıyla tamamlandı.',
        longDescription: 'Proje kapsamında mekân organizasyonu ve iç mekân bölüntüleri detaylı olarak planlanıp uygulandı. Giydirme malzemeleri, tasarım konseptine uygun şekilde seçilerek yüksek hassasiyetle monte edildi. Asma kat ve bahçe kapama alanları için çelik konstrüksiyon projeleri hazırlanarak sahada eksiksiz bir şekilde uygulandı. Bu kapsamlı çalışma sayesinde, hem mimari tasarımın estetik çizgisine hem de işlevselliğe uygun, modern ve konforlu bir restoran mekânı hayata geçirildi.',
        date: 'Ekim 2023',
        client: 'Hilltown AVM',
        projectType: 'Restoran & Yapısal Uygulama',
        location: 'Hilltown AVM, İstanbul',
        year: '2023',
        area: '1.200 m²',
        images: [
            require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /01.jpg'),
            require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /02.jpg'),
            require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /03.jpg'),
            require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /04.jpg'),
            require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /05.jpg'),
            require('./../../images/Proje Details/HUQQABAZ Istanbul Hilltown AVM /06.jpg')
        ]
    },
    'lokal-plants-etiler': {
        title: 'Lokal Plants – Etiler',
        category: 'Mağazalar',
        mainTitle: 'Kafe & İç Mimari Tasarım',
        description: 'Sağlıklı yiyecek ve içecek üretimi alanında hızla büyüyen Lokal Plants markasının, İstanbul Akaretler\'deki ilk şubesinden sonra Etiler\'deki yeni mekânının tasarım ve uygulama süreci de EKA Mimarlık & Mühendislik imzası taşıyor.',
        longDescription: 'Proje kapsamında markanın sağlıklı ve sürdürülebilir yaşam vizyonunu destekleyen özgün bir iç mimari kurgu oluşturuldu. Doğal malzemeler ve sade tasarım anlayışı ile kullanıcı dostu, huzurlu bir atmosfer tasarlandı. Akışkan, ferah ve fonksiyonel bir alan planlaması ile ziyaretçilere konforlu bir deneyim sunuldu. Uygulama süreci, tasarımın bütünlüğüne sadık kalınarak tüm aşamalarda titizlikle yönetildi. Lokal Plants Etiler şubesi; doğallığı, sağlıklı yaşam felsefesini ve minimal tasarım yaklaşımını bir araya getirerek hem görsel hem de işlevsel bir mekân deneyimi sunuyor.',
        date: 'Eylül 2023',
        client: 'Lokal Plants',
        projectType: 'Kafe & İç Mimari Tasarım',
        location: 'Etiler, İstanbul',
        year: '2023',
        images: [
            require('./../../images/Proje Details/Lokal Plants - Etiler/01.jpg'),
            require('./../../images/Proje Details/Lokal Plants - Etiler/02.jpg'),
            require('./../../images/Proje Details/Lokal Plants - Etiler/03.jpg'),
            require('./../../images/Proje Details/Lokal Plants - Etiler/04.jpg'),
            require('./../../images/Proje Details/Lokal Plants - Etiler/05.jpg'),
            require('./../../images/Proje Details/Lokal Plants - Etiler/06.jpg')
        ]
    },
    'riva-918': {
        title: 'Riva 918 – Müstakil Villa Projesi',
        category: 'Konutlar',
        mainTitle: 'Özel Konut Tasarımı & Uygulama',
        description: 'Riva 918 projesi, EKA Mimarlık & Mühendislik ekibi tarafından tasarlanıp sahada eksiksiz bir şekilde uygulanan, 6 oda, 1 salon, mutfak, 3 banyo, 1 WC ve 1 depodan oluşan modern bir müstakil villa projesidir.',
        longDescription: 'Doğayla bütünleşik konumu, çağdaş tasarım dili ve fonksiyonel planlamasıyla, yeni sahiplerine konforlu ve huzurlu bir yaşam vaat ediyor. Proje kapsamında akıllı ev teknolojileri ile modern yaşamın gereksinimlerine uygun, teknolojik bir altyapı sağlandı. Yerden ısıtma sistemi ile dengeli ve konforlu bir iç mekân iklimi oluşturuldu. Minimal tasarım ilkeleri doğrultusunda ferah, estetik ve işlevsel yaşam alanları tasarlandı. Çağdaş mimari yaklaşım, estetik detaylar ve fonksiyonel planlama bir araya getirilerek kullanıcı ihtiyaçlarına eksiksiz yanıt veren bir yapı ortaya kondu.',
        date: 'Ocak 2024',
        client: 'Riva Gayrimenkul',
        projectType: 'Özel Konut Tasarımı & Uygulama',
        location: 'Riva, Beykoz – İstanbul',
        year: '2024',
        area: '495 m² arsa',
        images: [
            require('./../../images/Proje Details/Riva 918/01.jpg'),
            require('./../../images/Proje Details/Riva 918/02.jpg'),
            require('./../../images/Proje Details/Riva 918/03.jpg'),
            require('./../../images/Proje Details/Riva 918/04.jpg'),
            require('./../../images/Proje Details/Riva 918/05.jpg'),
            require('./../../images/Proje Details/Riva 918/06.jpg')
        ]
    }
    // Diğer projeler buraya eklenebilir
};

class ProjectDetail1 extends React.Component {
    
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
        // URL'den proje ID'sini al (varsayılan olarak bkm-mutfak-maslak)
        const projectId = this.props.match?.params?.id || 'bkm-mutfak-maslak';
        const project = projectDetails[projectId] || projectDetails['bkm-mutfak-maslak'];

        return (
            <>
                <Header4 />
                <div className="page-content">
                    <Banner 
                        title={project.title} 
                        pagename="Proje Detayı" 
                        description={project.description} 
                        bgimage={bnrimg} 
                    />

                    {/* SECTION CONTENT START */}
                    <div className="section-full p-tb80 inner-page-padding stick_in_parent">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 col-md-7  sticky_column">
                                    <div className="project-detail-containt">
                                        <div className="bg-white text-black">
                                            <h3>{project.mainTitle}</h3>
                                            <p>{project.description}</p>
                                            <div className="product-block">
                                                <ul>
                                                    <li>
                                                        <h4 className="m-b10">Tarih</h4>
                                                        <p>{project.date}</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Müşteri</h4>
                                                        <p>{project.client}</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Proje Tipi</h4>
                                                        <p>{project.projectType}</p>
                                                    </li>
                                                    <li>
                                                        <h4 className="m-b10">Konum</h4>
                                                        <p>{project.location}</p>
                                                    </li>

                                                    {project.area && (
                                                        <li>
                                                            <h4 className="m-b10">Alan</h4>
                                                            <p>{project.area}</p>
                                                        </li>
                                                    )}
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
                                        {project.images.map((image, index) => (
                                            <div key={index} className="project-detail-pic m-b30">
                                                <div className="sx-media">
                                                    <img src={image} alt={`${project.title} - Fotoğraf ${index + 1}`} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="project-detail-containt-2 m-t50">
                                <h3>Proje Hakkında Detaylı Bilgi</h3>
                                <p className="m-b0">{project.longDescription}</p>
                            </div>
                        </div>
                    </div>
                    {/* SECTION CONTENT END  */}
                    <Projects6 />
                </div>

                <div className="modal fade" id="myModal5" role="dialog">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <ReactPlayer url='https://www.youtube.com/watch?v=Oy2QIiSQT2U' />
                        </div>
                    </div>
                </div>
                <Footer2 />
            </>
        );
    };
};

export default ProjectDetail1;