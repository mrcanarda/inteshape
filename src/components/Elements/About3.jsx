import React from 'react';
import { NavLink } from 'react-router-dom';

class About3 extends React.Component {
    render() {
        return (
            <>
                <div className={`${this.props.bgcolor} section-full mobile-page-padding p-t80 p-b50`}>
                    <div className="container">
                        <div className="section-content">
                            <div className="row">
                                <div className="col-xl-6 col-lg-6 col-md-12">
                                    <div className="about-home-3 m-b30 bg-white">
                                        <h3 className="m-t0 m-b20 sx-tilte">Ekibimizle Tanışın</h3>
                                        <p>EKA Mimarlık & Mühendislik, 2011 yılından bu yana İstanbul'da faaliyet gösteren, deneyimli mimar ve mühendislerden oluşan profesyonel bir ekiple hizmet vermektedir.</p>
                                        
                                        <h4 className="sx-text-primary m-b15">Mustafa Kanlı - İnşaat Mühendisi</h4>
                                        <p className="m-b15">Yıldız Teknik Üniversitesi İnşaat Fakültesi İnşaat mühendisliği bölümünden 2008 yılında mezun olmuştur. İş hayatına İstanbul'da faaliyet göstermekte olan bir yapı denetim firmasında başlayarak burada çok sayıda şantiyenin hem kaba inşaat hem de ince yapı uygulamaları konusundaki kontrollerini yaparak proje ve uygulama anlamında tecrübeler edinmiştir.</p>
                                        
                                        <h4 className="sx-text-primary m-b15">Mesut Kanlı - Mimar</h4>
                                        <p className="m-b0">Yıldız Teknik Üniversitesi ve Brno University of Technology Mimarlık Fakültesinde lisans eğitimi ve Yıldız Teknik Üniversitesi Yapı Anabilim Dalı yüksek lisans eğitimi sonrası çeşitli mimarlık ve mühendislik firmalarında proje yöneticiliği ve şantiye yürütücülüğü alanında projelerde yer almıştır.</p>
                                    </div>
                                </div>
                                <div className="col-xl-6 col-lg-6 col-md-12">
                                    <div className="video-section-full-v2">
                                        <div className="video-section-full bg-no-repeat bg-cover bg-center overlay-wraper m-b30" style={{ backgroundImage: 'url(/assets/media/images/HakkimizdaFoto.png)' }}>
                                            <div className="overlay-main bg-black opacity-04" />
                                            <div className="video-section-inner">
                                                <div className="video-section-content">
                                                    <div className="video-section-bottom">
                                                        <h3 className="sx-title text-white">15 Senelik<br />Tecrübe</h3>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }
};

export default About3;