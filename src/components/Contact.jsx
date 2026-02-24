import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook } from 'react-icons/fa';
import './Contact.css';
import { FaInstagram, FaX } from 'react-icons/fa6';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const contactRef = useRef(null);
  const socialsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const contact = contactRef.current;

    gsap.fromTo(
      contact,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    socialsRef.current.forEach((social, index) => {
      gsap.fromTo(
        social,
        { y: 50, opacity: 0, rotate: -180 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
          },
        }
      );
    });
  }, []);

  const addToRefs = (el) => {
    if (el && !socialsRef.current.includes(el)) {
      socialsRef.current.push(el);
    }
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <FaGithub />,
      url: 'https://github.com/NguyenNhatQuang-args',
      color: '#333'
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedin />,
      url: 'https://www.linkedin.com/in/quang-nguyen-nhat-a8747a213/',
      color: '#0077b5'
    },
    {
      name: 'Twitter',
      icon: <FaX />,
      url: 'https://x.com/ngnhtquang',
      color: '#232525'
    },
    {
        name:'Instagram',
        icon: <FaInstagram />,
        url: 'https://www.instagram.com/quang.nopeg/',
        color: '#c93e57'
    },
    {
        name:'Facebook',
        icon: <FaFacebook />,
        url: 'https://www.facebook.com/nhatquang9.10',
        color : '#1a17c5'
    }
  ];

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      text: 'nguyennhatquang091003@gmail.com',
      link: 'mailto:nguyennhatquang091003@gmail.com'
    },
    {
      icon: <FaPhone />,
      text: '+84 0787768051',
      link: 'tel:+840787768051'
    },
    {
      icon: <FaMapMarkerAlt />,
      text: 'Ho Chi Minh City, Vietnam',
      link: null
    }
  ];

  return (
    <section id="contact" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div ref={contactRef} className="contact-content">
          <div className="contact-card">
            <h3>Let's Work Together</h3>
            <p>
              Tôi luôn sẵn sàng thảo luận về các dự án mới, ý tưởng sáng tạo hoặc cơ hội để trở thành một phần trong tầm nhìn của bạn. Đừng ngần ngại liên hệ với tôi qua email hoặc điện thoại. Tôi mong muốn được kết nối và tạo ra những điều tuyệt vời cùng nhau!
            </p>
            
            <div className="contact-info">
              {contactInfo.map((info, index) => (
                <div key={index} className="info-item">
                  <div className="info-icon">{info.icon}</div>
                  {info.link ? (
                    <a href={info.link}>{info.text}</a>
                  ) : (
                    <span>{info.text}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="social-links">
              <h4>Connect With Me</h4>
              <div className="social-icons">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    ref={addToRefs}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    style={{ '--hover-color': social.color }}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="your.email@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" placeholder="Your message..." required></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>

        <div className="footer">
          <p>&copy; 2026 My Portfolio. Built with React & GSAP</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
