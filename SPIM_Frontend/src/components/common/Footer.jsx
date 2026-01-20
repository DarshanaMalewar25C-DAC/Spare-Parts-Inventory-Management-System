const Footer = () => (
  <footer className="bg-dark text-light mt-5">
    <div className="container py-4">
      <div className="row">
        <div className="col-md-4">
          <h6>SPIM System</h6>
          <p className="small">Spare Parts Inventory Management for automotive, electrical & electronic industries.</p>
        </div>
        <div className="col-md-4">
          <h6>Quick Links</h6>
          <div className="small">
            <div><a href="/" className="text-light text-decoration-none">Home</a></div>
            <div><a href="/about" className="text-light text-decoration-none">About</a></div>
            <div><a href="/contact" className="text-light text-decoration-none">Contact</a></div>
          </div>
        </div>
        <div className="col-md-4">
          <h6>Contact</h6>
          <div className="small">
            <div>📧 support@spareparts.com</div>
            <div>📞 +1 (555) 123-4567</div>
          </div>
        </div>
      </div>
      <hr />
      <div className="text-center">
        <small>© {new Date().getFullYear()} Spare Part Inventory Management System. All rights reserved.</small>
      </div>
    </div>
  </footer>
);

export default Footer;