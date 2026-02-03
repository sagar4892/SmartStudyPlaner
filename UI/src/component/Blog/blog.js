import { useState,useEffect } from 'react';

function Blog () {
    const [role, setRole] = useState(localStorage.getItem('role'));
    useEffect(()=>{
        const interval = setInterval(()=>{
            setRole(localStorage.getItem("role"));
        },200);
        
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {!role && (
                <div>
                    <section id="blog" className="section-padding">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="section-title-header text-center">
                                        <h2 className="section-title">Study Tips & Updates</h2>
                                        <p>Latest insights, planning strategies, and productivity tips for smart learners</p>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-xs-12">
                                    <div className="blog-item text-center">
                                        <div className="blog-image">
                                            <a><img className="img-fluid" src="assets/img/blog/img1.png" alt=""/></a>
                                        </div>
                                        <div className="date">01 January, 2026</div>
                                            <div className="descr">
                                            <h3 className="title">
                                                <a>Learn how to manage time, and study routine actually works.</a>
                                            </h3>
                                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias laudantium fugiat, eius sint.</p>
                                        </div>
                                        <div className="blog-footer hide-on-list">
                                            <div className="float-left">
                                                <p className="prop-user"><a><i className="lni-user"></i> Admin</a></p>
                                            </div>
                                            <div className="float-right">
                                                <span><i className="lni-heart"></i> 210</span>
                                                <span><i className="lni-comments"></i> 18</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-xs-12">
                                    <div className="blog-item text-center">
                                        <div className="blog-image">
                                            <a><img className="img-fluid" src="assets/img/blog/img2.webp" alt=""/></a>
                                        </div>
                                        <div className="date">05 January, 2026</div>
                                            <div className="descr">
                                            <h3 className="title">
                                                <a>Smart Time Management for Students</a>
                                            </h3>
                                            <p>Discover practical time management techniques to balance studies, breaks, and revisions.</p>
                                        </div>
                                        <div className="blog-footer hide-on-list">
                                            <div className="float-left">
                                                <p className="prop-user"><a><i className="lni-user"></i> Admin</a></p>
                                            </div>
                                            <div className="float-right">
                                                <span><i className="lni-heart"></i> 185</span>
                                                <span><i className="lni-comments"></i> 22</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-xs-12">
                                    <div className="blog-item text-center">
                                        <div className="blog-image">
                                            <a>
                                                <img className="img-fluid" src="assets/img/blog/img3.webp" alt=""/>
                                            </a>
                                        </div>
                                    <div className="date">10 January, 2026</div>
                                        <div className="descr">
                                            <h3 className="title">
                                                <a>Track Progress and Stay Motivated</a>
                                            </h3>
                                            <p>Understand how tracking tasks and progress can improve focus and boost learning confidence.</p>
                                        </div>
                                        <div className="blog-footer hide-on-list">
                                            <div className="float-left">
                                                <p className="prop-user"><a><i className="lni-user"></i> Admin</a></p>
                                            </div>
                                            <div className="float-right">
                                                <span><i className="lni-heart"></i> 240</span>
                                                <span><i className="lni-comments"></i> 27</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default Blog;