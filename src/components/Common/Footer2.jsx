import React from 'react';
import { NavLink } from 'react-router-dom';
import Switcher from '../Elements/Switcher';

var bnr = '/assets/media/images/FooterPhoto.png';

class Footer2 extends React.Component {
    render() {

        return (
            <>
                <footer className="site-footer footer-large footer-dark footer-wide">
                    {/* FOOTER BLOCKES START */}
                    <div className="footer-top overlay-wraper bg-cover" style={{backgroundImage:"url(" + bnr + ")"}}>
                        <div className="overlay-main sx-bg-secondry opacity-08" />
                        <div className="container">
                            <div className="row justify-content-between">
                                {/* LEFT SIDE - LOGO & ABOUT */}
                                <div className="col-lg-4 col-md-6 col-sm-12">
                                    <div className="widget widget_about">
                                        {/*<h4 class="widget-title">About Company</h4>*/}
                                        <div className="logo-footer clearfix p-b15">
                                            <NavLink to={"./"}>
                                                <img 
                                                    src={require('./../../images/EKA Logo.png')} 
                                                    alt="EKA Logo" 
                                                    style={{
                                                        width: '120px',
                                                        height: 'auto',
                                                        filter: 'brightness(0) invert(1)',
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                />
                                            </NavLink>
                                        </div>
                                        <p>EKA Mimarlık ve Mühendislik, müşteri odaklı yaklaşımı ve yüksek kalite standartlarıyla sektörde güvenilir bir marka olmayı hedeflemektedir. Yaratıcı ve işlevsel tasarımlar sunarken, mühendislik çözümleriyle güvenlik ve dayanıklılığı ön planda tutmaktadır.</p>
                                        <ul className="social-icons  sx-social-links">
                                            <li><a href="https://www.instagram.com/ekamimarlikmuhendislik?igsh=MTRndzBpajg2b205MA==" className="fa fa-instagram" target="_blank"></a></li>
                                            <li><a href="https://www.linkedin.com/company/eka-mimarlikmuhendislik/?viewAsMember=true" className="fa fa-linkedin" target="_blank"></a></li>
                                        </ul>
                                    </div>
                                </div>
                                
                                {/* RIGHT SIDE - LINKS & CONTACT */}
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <div className="row">
                                        {/* USEFUL LINKS */}
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="widget widget_services inline-links">
                                                <h5 className="widget-title" style={{color: 'white', fontWeight: 'bold'}}>Site haritası</h5>
                                                <ul>
                                                    <li><NavLink to={"/"}>Anasayfa</NavLink></li>
                                                    <li><NavLink to={"/about-2"}>Hakkımızda</NavLink></li>
                                                    <li><NavLink to={"/project-grid-3-columns"}>Projelerimiz</NavLink></li>
                                                    <li><NavLink to={"/kariyer"}>Kariyer</NavLink></li>
                                                    <li><NavLink to={"/blog-grid"}>Kentsel Gündem</NavLink></li>
                                                    <li><NavLink to={"/contact-us"}>İletişim</NavLink></li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/* CONTACT US */}
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="widget widget_address_outer">
                                                <h5 className="widget-title" style={{color: 'white', fontWeight: 'bold'}}>Bizimle iletişime geçin</h5>
                                                <ul className="widget_address">
                                                    <li>Maslak Mah. MASLAK42 KOLLEKTİFHOUSE Kat:7 No:745 Sarıyer / İstanbul</li>
                                                    <li>info@eka-arc.com</li>
                                                    <li>0 554 343 15 81</li>
                                                    <li>0 505 302 89 11</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* FOOTER COPYRIGHT */}
                    <div className="footer-bottom overlay-wraper">
                        <div className="overlay-main" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-8">
                                    <div className="footer-bottom-left">
                                        <span className="copyrights-text">© 2025 EKA Mimarlık & Mühendislik. Tüm hakları saklıdır.</span>
                                        <span style={{marginLeft: '20px'}}>
                                            <a href="#" style={{color: '#fff', textDecoration: 'none', marginRight: '20px'}}>KVKK Aydınlatma Metni</a>
                                            <a href="#" style={{color: '#fff', textDecoration: 'none'}}>Aydınlatma Metni</a>
                                        </span>
                                    </div>
                                </div>
                                <div className="col-lg-4 text-right">
                                    <div className="footer-bottom-right">
                                        <img 
                                            src={require('./../../images/KleineZimmer-2.png')} 
                                            alt="KleineZimmer-2" 
                                            style={{
                                                height: '30px',
                                                width: 'auto'
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </footer>
                <Switcher />
            </>
        );
    };
};

export default Footer2;