import React from 'react';
import { NavLink } from 'react-router-dom';
import Switcher from '../Elements/Switcher';

class Footer3 extends React.Component {
    render() {

        return (
            <>
                <footer className="site-footer footer-large  footer-light footer-wide">
                    {/* FOOTER BLOCKES START */}
                    <div className="footer-top overlay-wraper" style={{ backgroundImage: 'url(/assets/media/images/FooterPhoto.png)', backgroundSize: 'cover', backgroundPosition: 'center center', backgroundRepeat: 'no-repeat', minHeight: '400px' }}>
                        <div className="overlay-main" />
                        <div className="container-fluid">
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
                                            <li><a href="https://www.behance.net/" className="fa fa-behance" target="_blank"></a></li>
                                            <li><a href="https://www.facebook.com" className="fa fa-facebook" target="_blank"></a></li>
                                            <li><a href="https://twitter.com" className="fa fa-twitter" target="_blank"></a></li>
                                            <li><a href="https://www.instagram.com" className="fa fa-instagram" target="_blank"></a></li>
                                        </ul>
                                    </div>
                                </div>
                                
                                {/* RIGHT SIDE - LINKS & CONTACT */}
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <div className="row">
                                        {/* USEFUL LINKS */}
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="widget widget_services inline-links">
                                                <h5 className="widget-title">Useful links</h5>
                                                <ul>
                                                    <li><NavLink to={"/about-1"}>About</NavLink></li>
                                                    <li><NavLink to={"/services-1"}>Services</NavLink></li>
                                                    <li><NavLink to={"/project-grid-3-columns"}>Projelerimiz</NavLink></li>
                                                    <li><NavLink to={"/blog-grid"}>Blog</NavLink></li>
                                                    <li><NavLink to={"/contact-us"}>Contact Us</NavLink></li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/* CONTACT US */}
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="widget widget_address_outer">
                                                <h5 className="widget-title">Contact Us</h5>
                                                <ul className="widget_address">
                                                    <li>756 Livingston Street, Brooklyn, NY 11201, United State</li>
                                                    <li>7xthemedemo@gmail.com</li>
                                                    <li>(+298) 012-3456-789</li>
                                                    <li>(+298) 146-6543-480</li>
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
                            <div className="clearfix">
                                <div className="sx-footer-bot-center">
                                    <span className="copyrights-text">© 2019 Your Company. Designed By 7xtheme.</span>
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

export default Footer3;