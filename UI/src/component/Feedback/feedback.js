import { useState,useEffect } from 'react';
import axios from "axios";
import { apiFeedbackUrl } from '../../apiURl';
import { useToast } from "../ToastComponent/toastComponent";

function Feedback(){
    const [role, setRole] = useState(localStorage.getItem('role'));
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [message, setMessage] = useState("");
    const { showToast } = useToast();

    useEffect(()=>{
        const interval = setInterval(()=>{
            setRole(localStorage.getItem("role"));
        },200);
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = async (e)=>{
        e.preventDefault();

        if (!name || !email || !mobile || !message) {
            showToast("error", "All Fields are Required ❌", 3000);
            return;
        }

        try {
            const res = await axios.post(apiFeedbackUrl + "save", {
                name: name, email: email,
                mobile: mobile, message: message});

            if (res.data.msg) {
                showToast("success", "💐 Thank You for Giving Feedback ", 3000);
                setName("");
                setEmail("");
                setMobile("");
                setMessage("");
            }
            else {
                showToast("error", "Failed to Submit Feedback ❌", 3000);
            }
        } catch (err) {
            showToast("error", "Server Error ❌", 3000);
        }
    }

    return (
        <>
            {!role && (
                <div>
                    <section id="contact-section" className="section-padding">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-5 col-md-6">
                                    <div className="contact-right-area">
                                        <h2 className="title-">Get In Touch</h2>
                                        <p>If you are interested in working with us, <br /> please get in touch.</p>
                                        <div className="contact-right">
                                            <div className="single-contact">
                                                <div className="contact-icon">
                                                    <i className="lni-map-marker"></i>
                                                </div>
                                                <p>B-Block, Abhay Khel Prashal, Indore</p>
                                            </div>
                                            <div className="single-contact">
                                                <div className="contact-icon">
                                                    <i className="lni-envelope"></i>
                                                </div>
                                                <p><a>studyplanner@gmail.com</a></p>
                                            </div>
                                            <div className="single-contact">
                                                <div className="contact-icon">
                                                    <i className="lni-phone-handset"></i>
                                                </div>
                                                <p><a>0731- 2431972, 4290730</a></p>
                                            </div>
                                        </div>
                                        <div className="social-icon">
                                            <a className="facebook"><i className="lni-facebook-filled"></i></a>
                                            <a className="twitter"><i className="lni-twitter-filled"></i></a>
                                            <a className="instagram"><i className="lni-instagram-filled"></i></a>
                                            <a className="linkedin"><i className="lni-linkedin-filled"></i></a>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7 col-md-6 form-line">
                                    <h2>FeedBack</h2>
                                    <form role="form" method="post" id="contactForm" name="contact-form" data-toggle="validator" onSubmit={handleSubmit}>
                                        <div className="form-group">
                                            <input type="text" className="form-control" id="name" name="name" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} required/>
                                                <div className="help-block with-errors"></div>
                                        </div>
                                        <div className="form-group">                
                                            <input type="email" className="form-control" id="email" name="email" placeholder="Email Address" value={email} onChange={e=>setEmail(e.target.value)} required/>
                                            <div className="help-block with-errors"></div>
                                        </div>  
                                        <div className="form-group">
                                            <input type="tel" className="form-control" id="msg_subject" name="mobile" placeholder="Enter Mobile Number" value={mobile} onChange={e=>setMobile(e.target.value)} required/>
                                            <div className="help-block with-errors"></div>
                                        </div>
                                        <div className="form-group">
                                            <textarea className="form-control" rows="5" id="message" name="message" placeholder="Message" value={message} onChange={e=>setMessage(e.target.value)} required></textarea>
                                        </div>
                                        <div className="form-submit">
                                            <button type="submit" className="btn btn-common" id="form-submit"><i className="fa fa-paper-plane" aria-hidden="true"></i>  Send Message</button>
                                            <div id="msgSubmit" className="h3 text-center hidden"></div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default Feedback;