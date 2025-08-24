import React from 'react';
import { NavLink } from 'react-router-dom';
import Header4 from './../Common/Header4';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';

const blogs = [
    {
        image: '/assets/media/images/Yarisi bizden.png',
        title: 'Yarısı Bizden\'de Merak Edilen Sorular ve Yanıtları',
        author: 'John',
        date: '24',
        month: 'Ağustos',
        comments: '3 Comment'
    },
    {
        image: '/assets/media/images/Besiktas haber.png',
        title: 'Beşiktaş Belediyesi Kentsel Dönüşüm İçin İlk Kepçe Vurdu!',
        author: 'John',
        date: '22',
        month: 'Ağustos',
        comments: '5 Comment'
    },
    {
        image: '/assets/media/images/Tarihi Yarımada.png',
        title: 'Tarihi Yarımada\'da Ulaşımda Yeni Dönem',
        author: 'John',
        date: '21',
        month: 'Ağustos',
        comments: '5 Comment'
    },
    {
        image: '/assets/media/images/mimarlar odasi .png',
        title: 'Kamuda Ataması Yapılmayan Mimarlar İçin Çok Yönlü Çalışma Başlatıldı',
        author: 'John',
        date: '19',
        month: 'Ağustos',
        comments: '5 Comment'
    }
    // Daha sonra eklenecek haberler:
    // {
    //     image: require('./../../images/blog/blog-grid/pic4.jpg'),
    //     title: 'Don\'t get framed by the competition, trust our...',
    //     author: 'John',
    //     date: '18',
    //     month: 'SEP',
    //     comments: '5 Comment'
    // },
    // {
    //     image: require('./../../images/blog/blog-grid/pic5.jpg'),
    //     title: 'We\'re the construction kings, building up great...',
    //     author: 'John',
    //     date: '15',
    //     month: 'SEP',
    //     comments: '2 Comment'
    // }
]

var bnrimg = '/assets/media/images/Blog-Hero.JPG';

class BlogGrid extends React.Component {
    render() {
        return (
            <>
                <Header4 />
                <div className="page-content">
                    <Banner title="Kentsel Gündem" pagename="Kentsel Gündem" description="İstanbul'un kentsel dönüşüm sürecinde güncel gelişmeler, projeler ve yenilikler hakkında bilgi alın." bgimage={bnrimg}/>
                   
                    <div className="section-full p-tb80 bg-white inner-page-padding">
                       
                    <div className="container">
                            <div className="masonry-outer mfp-gallery news-grid clearfix row ">
                                {blogs.map((item, index) => (
                                    <div className="masonry-item  col-lg-4 col-md-6 col-sm-12" key={index}>
                                    <div className="blog-post blog-grid date-style-2">
                                        <div className="sx-post-media sx-img-effect img-reflection">
                                            <NavLink to={index === 0 ? "/blog-single" : index === 1 ? "/blog-single-besiktas" : index === 2 ? "/blog-single-tarihi-yarimada" : index === 3 ? "/blog-single-mimarlar-odasi" : "/blog-single"}><img src={item.image} alt="" /></NavLink>
                                        </div>
                                        <div className="sx-post-info p-t30">
                                            <div className="sx-post-meta ">
                                                <ul>
                                                    <li className="post-date"><strong>{item.date}</strong> <span>{item.month}</span> </li>
                                                </ul>
                                            </div>
                                            <div className="sx-post-title ">
                                                <h4 className="post-title"><NavLink to={index === 0 ? "/blog-single" : index === 1 ? "/blog-single-besiktas" : index === 2 ? "/blog-single-tarihi-yarimada" : index === 3 ? "/blog-single-mimarlar-odasi" : "/blog-single"}>{item.title}</NavLink></h4>
                                            </div>
                                            <div className="sx-post-readmore">
                                                <NavLink to={index === 0 ? "/blog-single" : index === 1 ? "/blog-single-besiktas" : index === 2 ? "/blog-single-tarihi-yarimada" : index === 3 ? "/blog-single-mimarlar-odasi" : "/blog-single"} title="READ MORE" rel="bookmark" className="site-button-link">Devamını Oku</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                ))}
                            </div>    
                            {/* Daha sonra aktif hale getirilecek sayfa numaraları:
                            <ul className="pagination m-t30 m-b0">
                                <li><NavLink to={"#"}>«</NavLink></li>
                                <li className="active"><NavLink to={"#"}>1</NavLink></li>
                                <li><NavLink to={"#"}>2</NavLink></li>
                                <li><NavLink to={"#"}>3</NavLink></li>
                                <li><NavLink to={"#"}>4</NavLink></li>
                                <li><NavLink to={"#"}>5</NavLink></li>
                                <li><NavLink to={"#"}>»</NavLink></li>
                            </ul>
                            */}
                        </div>
                       
                    </div>
                    
                </div>

                <Footer2 />
            </>
        );
    };
};

export default BlogGrid;