import React from 'react';
import { NavLink } from 'react-router-dom';

var bgimg1 = require('./../../images/background/bg-5.png');
var bgimg2 = require('./../../images/Home Exam Photo.jpg');
var bgimg3 = require('./../../images/background/cross-line2.png');

class WhatWeDo1 extends React.Component {
    render() {
        return (
            <>
                <style>
                    {`
                        .site-button-link.custom-button-link {
                            text-transform: none !important;
                            color: #333 !important;
                            transition: all 0.3s ease !important;
                            background: none !important;
                            padding: 0 !important;
                            margin: 0 !important;
                            border: none !important;
                            position: relative !important;
                        }
                        .site-button-link.custom-button-link:hover {
                            color: #1C5090 !important;
                        }
                        .site-button-link.custom-button-link::before {
                            background-color: #1C5090 !important;
                            height: 3px !important;
                            width: 80% !important;
                        }
                        .site-button-link.custom-button-link::after {
                            display: none !important;
                        }
                    `}
                </style>
                <div className="section-full  mobile-page-padding bg-white  p-t80 p-b30 bg-repeat overflow-hide" style={{ backgroundImage: 'url(' + bgimg1 + ')' }}>
                    <div className="container right-half-bg-image-outer">
                        <div className="right-half-bg-image bg-parallax bg-fixed bg-top-right" data-stellar-background-ratio={0} style={{ backgroundImage: 'url(' + bgimg2 + ')' }} />
                        {/* TITLE START */}
                        <div className="section-head">
                            <div className="sx-separator-outer separator-left">
                                <div className="sx-separator bg-white bg-moving bg-repeat-x" style={{ backgroundImage: 'url(' + bgimg3 + ')' }}>
                                    <h3 className="sep-line-one">EKA Mimarlık & Mühendislik</h3>
                                </div>
                            </div>
                        </div>
                        {/* TITLE END */}
                        <div className="section-content">
                            <div className="row number-block-one-outer justify-content-center">
                                <div className="col-lg-4 col-md-6 col-sm-6 m-b30">
                                    <div className="number-block-one animate-in-to-top">
                                        <img src={require('./../../images/Homepage photo 1.png')} alt="Mimari" />
                                        <div className="figcaption bg-white text-center p-a20">
                                            <h4 className="m-a0">Mimari</h4>
                                        </div>
                                        <div className="figcaption-number text-center sx-text-primary animate-in-to-top-content">
                                            <span style={{ color: '#1C5090' }}>01</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-6 m-b30">
                                    <div className="number-block-one animate-in-to-top">
                                        <img src={require('./../../images/Homepage photo 2.png')} alt="Kentsel Dönüşüm" />
                                        <div className="figcaption bg-white text-center p-a20">
                                            <h4 className="m-a0">Kentsel Dönüşüm</h4>
                                        </div>
                                        <div className="figcaption-number text-center sx-text-primary animate-in-to-top-content">
                                            <span style={{ color: '#1C5090' }}>02</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-6 m-b30">
                                    <div className="number-block-one animate-in-to-top">
                                        <img src={require('./../../images/Homepage photo 3.png')} alt="İç Mimarlık" />
                                        <div className="figcaption bg-white text-center p-a20">
                                            <h4 className="m-a0">İç Mimarlık</h4>
                                        </div>
                                        <div className="figcaption-number text-center sx-text-primary animate-in-to-top-content">
                                            <span style={{ color: '#1C5090' }}>03</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="large-title-block full-content bg-gray">
                                <div className="row">
                                    <div className="col-lg-6 col-md-12 col-sm-12">
                                        <div className="large-title">
                                            <h3 className="m-tb0">Deprem Değil, Güvensiz Yapılar Risk Taşır</h3>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12	col-sm-12">
                                        <div className="large-title-info">
                                            <p>Eka Mimarlık & Mühendislik olarak, İstanbul'un dört bir yanında yürüttüğümüz kentsel dönüşüm projeleriyle sadece binaları değil, yaşamları da yeniden inşa ediyoruz.</p>
                                            <div className="text-left">
                                                <NavLink to={"/about-1"} className="site-button-link custom-button-link">Daha Fazla Bilgi Al</NavLink>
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

export default WhatWeDo1;