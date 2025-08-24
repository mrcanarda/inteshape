import React from 'react';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';

var bnrimg = '/assets/media/images/Kariyer.png';

class Kariyer extends React.Component {
    render() {
        return (
            <>
                <Header4 />
                <div className="page-content">
                    <Banner title="Kariyer" pagename="Kariyer" description="EKA Mimarlık & Mühendislik ailesine katılmak için özgeçmişinizi bizimle paylaşın." bgimage={bnrimg}/>
                    
                    <style>
                        {`
                            .btn-half.site-button span {
                                color: #fff !important;
                            }
                        `}
                    </style>
                    
                    {/* SECTION CONTENTG START */}
                    <div className="section-full p-tb80 inner-page-padding">
                        {/* LOCATION BLOCK*/}
                        <div className="container">
                            {/* CONTACT FORM */}
                            <div className="section-content">
                                {/* CONTACT FORM*/}
                                <div className="row">
                                    <div className="col-lg-8 col-md-12 col-sm-12">
                                        <form className="contact-form cons-contact-form bg-gray p-a30" method="post" action="mailto:info@eka-arc.com" encType="multipart/form-data">
                                            <div className="contact-one">
                                                {/* TITLE START */}
                                                <div className="section-head">
                                                    <div className="sx-separator-outer separator-left">
                                                        <div className="sx-separator bg-white bg-moving bg-repeat-x" style={{ backgroundImage: 'url(images/background/cross-line2.png)' }}>
                                                            <h3 className="sep-line-one">Özgeçmişinizi Bizimle Paylaşın</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* TITLE END */}
                                                
                                                <div className="form-group">
                                                    <input name="username" type="text" required className="form-control" placeholder="Ad Soyad" />
                                                </div>
                                                <div className="form-group">
                                                    <input name="email" type="email" className="form-control" required placeholder="E-posta Adresi" />
                                                </div>
                                                <div className="form-group">
                                                    <input name="phone" type="tel" className="form-control" placeholder="Telefon Numarası" />
                                                </div>
                                                <div className="form-group">
                                                    <input name="position" type="text" className="form-control" placeholder="Başvurmak İstediğiniz Pozisyon" />
                                                </div>
                                                <div className="form-group">
                                                    <textarea name="message" rows={4} className="form-control" placeholder="Kendinizi tanıtın ve neden bizimle çalışmak istediğinizi belirtin..." defaultValue={""} />
                                                </div>
                                                <div className="form-group">
                                                    <label htmlFor="cv-upload" className="form-label">CV Yükle (PDF, DOC, DOCX)</label>
                                                    <input 
                                                        type="file" 
                                                        id="cv-upload" 
                                                        name="cv" 
                                                        className="form-control" 
                                                        accept=".pdf,.doc,.docx" 
                                                        required 
                                                    />
                                                </div>
                                                <div className="text-right">
                                                    <button name="submit" type="submit" value="Submit" className="site-button btn-half">
                                                        <span>Özgeçmiş Gönder</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                    <div className="col-lg-4 col-md-12 col-sm-12">
                                        <div className="contact-info block-shadow bg-white bg-center p-a40" style={{ backgroundImage: 'url(images/background/bg-map.png)' }}>
                                            <div>
                                                {/* TITLE START */}
                                                <div className="section-head">
                                                    <div className="sx-separator-outer separator-left">
                                                        <div className="sx-separator bg-white bg-moving bg-repeat-x" style={{ backgroundImage: 'url(images/background/cross-line2.png)' }}>
                                                            <h3 className="sep-line-one">Kariyer Fırsatları</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* TITLE END */}
                                                
                                                <div className="sx-icon-box-wraper left p-b30">
                                                    <div className="icon-xs"><i className="fa fa-users" /></div>
                                                    <div className="icon-content">
                                                        <h5 className="m-t0">Takım Çalışması</h5>
                                                        <p>Yaratıcı ve dinamik bir ekibin parçası olun</p>
                                                    </div>
                                                </div>
                                                <div className="sx-icon-box-wraper left p-b30">
                                                    <div className="icon-xs"><i className="fa fa-graduation-cap" /></div>
                                                    <div className="icon-content">
                                                        <h5 className="m-t0">Sürekli Gelişim</h5>
                                                        <p>Kariyerinizde ilerleme ve öğrenme fırsatları</p>
                                                    </div>
                                                </div>
                                                <div className="sx-icon-box-wraper left">
                                                    <div className="icon-xs"><i className="fa fa-star" /></div>
                                                    <div className="icon-content">
                                                        <h5 className="m-t0">Yenilikçi Projeler</h5>
                                                        <p>İstanbul'un önemli projelerinde yer alın</p>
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

export default Kariyer;
