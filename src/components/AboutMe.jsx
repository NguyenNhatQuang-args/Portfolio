import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutMe.css';

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;

    gsap.fromTo(
      content,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    gsap.fromTo(
      card,
      { x: 100, opacity: 0, rotateY: 90 },
      {
        x: 0,
        opacity: 1,
        rotateY: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    // Floating animation for card
    gsap.to(card, {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div ref={contentRef} className="about-text">
            <h3>Nguyễn Nhật Quang</h3>
            <p>
              Tôi là sinh viên ngành Công nghệ Thông tin, định hướng phát triển Backend Developer. Tôi tập trung vào xây dựng RESTful API bằng C# và ASP.NET Core, thiết kế cơ sở dữ liệu SQL và tối ưu kiến trúc hệ thống. Mục tiêu của tôi là trở thành một lập trình viên backend chuyên nghiệp với tư duy thiết kế hệ thống tốt.
            </p>
            <p>
                Khả năng giao tiếp và tiếp thu kiến thức nhanh chóng giúp tôi làm việc hiệu quả trong môi trường nhóm và liên tục cập nhật công nghệ mới. Tôi đam mê giải quyết vấn đề và luôn tìm kiếm cơ hội để học hỏi và phát triển kỹ năng của mình.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>1+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h4>3</h4>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h4>10+</h4>
                <p>Technologies</p>
              </div>
            </div>
          </div>
          <div ref={cardRef} className="about-card">
            <div className="card-glow"></div>
            <div className="profile-image">
              <img 
                src="https://i.postimg.cc/66cFnpxG/CA499459-FCD3-4F57-94E1-8BF33C73DE08.jpg" 
                alt="Profile" 
              />
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
