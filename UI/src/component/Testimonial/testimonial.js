import { useState,useEffect } from 'react';

function Testimonial () {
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
                    <section className="testimonial section-padding">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                                    <div id="testimonials" className="owl-carousel">
                                        <div className="item">
                                            <div className="testimonial-item">
                                                <div className="content">
                                                    <p className="description">Smart Study Planner completely changed the way I study. The task-based planning and progress tracking helped me stay consistent and complete my syllabus on time.</p>
                                                </div>
                                            </div>
                                            <div className="client-info">
                                                <div className="img-thumb">
                                                    <img src="assets/img/testimonial/img1.webp" style={{height:80,width:80}} alt=""/>
                                                </div>
                                                <div className="info-text">
                                                    <h2><a>Rahul Sharma</a></h2>
                                                    <h4><a>College Student</a></h4>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="item">
                                            <div className="testimonial-item">
                                                <div className="content">
                                                    <p className="description">Managing daily study tasks became much easier with Smart Study Planner. The clear structure keeps me focused and stress-free during exams.</p>
                                                </div>
                                            </div>
                                            <div className="client-info">
                                                <div className="img-thumb">
                                                    <img src="assets/img/testimonial/img2.avif" style={{height:80,width:80}} alt=""/>
                                                </div>
                                                <div className="info-text">
                                                    <h2><a>Ananya Verma</a></h2>
                                                    <h4><a>Class 12 Student</a></h4>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="item">
                                            <div className="testimonial-item">
                                                <div className="content">
                                                    <p className="description">I struggled with time management earlier, but this platform helped me plan my studies smartly and stay on track throughout the semester.</p>
                                                </div>
                                            </div>
                                            <div className="client-info">
                                                <div className="img-thumb">
                                                    <img src="assets/img/testimonial/img3.jpg" style={{height:80,width:80}} alt=""/>
                                                </div>
                                                <div className="info-text">
                                                    <h2><a>Aman Patel</a></h2>
                                                    <h4><a>Engineering Student</a></h4>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="item">
                                            <div className="testimonial-item">
                                                <div className="content">
                                                    <p className="description">Smart Study Planner helps me stay disciplined during exam preparation. Daily task planning and consistency make studying more focused and effective.</p>
                                                </div>
                                            </div>
                                            <div className="client-info">
                                                <div className="img-thumb">
                                                    <img src="assets/img/testimonial/img4.jpg" style={{height:80,width:80}} alt=""/>
                                                </div>
                                                <div className="info-text">
                                                    <h2><a>Pooja Singh</a></h2>
                                                    <h4><a>Competitive Exam Aspirent</a></h4>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="item">
                                            <div className="testimonial-item">
                                                <div className="content">
                                                    <p className="description">The progress tracking feature motivates me every day and keeps me accountable. Seeing completed tasks gives a real sense of achievement and confidence.</p>
                                                </div>
                                            </div>
                                            <div className="client-info">
                                                <div className="img-thumb">
                                                    <img src="assets/img/testimonial/img5.jpg" style={{height:80,width:80}} alt=""/>
                                                </div>
                                                <div className="info-text">
                                                    <h2><a>Rohit Mehta</a></h2>
                                                    <h4><a>University Student</a></h4>
                                                </div>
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

export default Testimonial;