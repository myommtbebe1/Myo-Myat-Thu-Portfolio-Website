import React from 'react';

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-section-container">
        <div className="contact-card reveal reveal-pop">
          <h2 className="contact-page-title text-danger">Get in Touch</h2>
          <p className="contact-page-lead">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
          <div className="row g-4 g-lg-5 contact-layout-row">
            <div className="col-12 col-xl-5 contact-info-col order-2 order-xl-1">
              <h4 className="contact-info-heading">Contact Information</h4>
              <div className="contact-info-list">
                <div className="row">
                  <div className="d-flex p-4 rounded circle contact-info-item">
                    <i className="fa-solid fa-envelope fa-xl contact-info-icon" style={{ paddingTop: '21px' }} />
                    <div className="d-flex flex-column contact-info-text" style={{ paddingLeft: '30px' }}>
                      <div className="p-1"><h4>Email</h4></div>
                      <div className="p-1"><p>myomyatthu6666@gmail.com</p></div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="d-flex p-4 rounded circle contact-info-item">
                    <i className="fa-solid fa-phone fa-xl contact-info-icon" style={{ paddingTop: '21px' }} />
                    <div className="d-flex flex-column contact-info-text" style={{ paddingLeft: '30px' }}>
                      <div className="p-1"><h4>Phone</h4></div>
                      <div className="p-1"><p>+66 80-110-8569</p></div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="d-flex p-4 rounded circle contact-info-item">
                    <i className="fa-solid fa-location-dot fa-xl contact-info-icon" style={{ paddingTop: '21px' }} />
                    <div className="d-flex flex-column contact-info-text" style={{ paddingLeft: '30px' }}>
                      <div className="p-1"><h4>Location</h4></div>
                      <div className="p-1"><p>52, 347 ถนน พหลโยธิน, Lak Hok, Mueang Pathum Thani District, Pathum Thani 12000</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-xl-7 contact-form-col order-1 order-xl-2">
              <form
                className="contact-form"
                action="https://formsubmit.co/myomyatthu6666@gmail.com"
                method="POST"
              >
                <label htmlFor="email" className="form-label">Email address:</label>
                <div className="input-group mb-4 contact-form-field">
                  <input name="email" type="email" id="email" className="form-control" placeholder="Enter Your Email...." required />
                </div>

                <label htmlFor="name" className="form-label">Name:</label>
                <div className="mb-4 input-group contact-form-field">
                  <input name="name" type="text" id="name" className="form-control" placeholder="Enter Your Name" required />
                </div>

                <div className="mb-4 mt-5 form-floating contact-form-field contact-form-field--full">
                  <textarea name="message" className="form-control" id="query" style={{ height: '140px' }} placeholder="query" />
                  <label htmlFor="query">Your query...</label>
                </div>

                <div className="mb-4 text-center contact-form-submit">
                  <button type="submit" className="btn btn-danger rounded shadow-sm p-2 contact-submit-btn">
                    <i className="fa-solid fa-paper-plane mx-2" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
