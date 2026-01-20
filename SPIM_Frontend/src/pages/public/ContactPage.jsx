import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold mb-3">Contact Us</h1>
        <p className="lead text-muted">
          Get in touch with us for any questions about our spare parts inventory system
        </p>
      </div>

      <div className="row g-5">
        {/* Contact Form */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h4 className="mb-4">Send us a Message</h4>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Subject *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Message *</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary btn-lg">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <h4 className="mb-4">Get in Touch</h4>
              
              <div className="mb-4">
                <h6 className="fw-bold mb-2">📧 Email</h6>
                <p className="mb-0">support@spareparts.com</p>
                <small className="text-muted">We reply within 24 hours</small>
              </div>
              
              <div className="mb-4">
                <h6 className="fw-bold mb-2">📞 Phone</h6>
                <p className="mb-0">+1 (555) 123-4567</p>
                <small className="text-muted">Mon-Fri: 9:00 AM - 6:00 PM</small>
              </div>
              
              <div className="mb-4">
                <h6 className="fw-bold mb-2">📍 Address</h6>
                <p className="mb-0">123 Industrial Avenue<br />Tech City, TC 12345<br />United States</p>
              </div>
              
              <div className="mb-4">
                <h6 className="fw-bold mb-2">🕒 Business Hours</h6>
                <p className="mb-1">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="mb-1">Saturday: 10:00 AM - 4:00 PM</p>
                <p className="mb-0">Sunday: Closed</p>
              </div>
              
              <div>
                <h6 className="fw-bold mb-2">🚚 Emergency Support</h6>
                <p className="mb-0">24/7 support for critical spare parts</p>
                <small className="text-muted">Call: +1 (555) 999-0000</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
