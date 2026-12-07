const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-four dark-bg items-center justify-center">
      <div className="container">
        <p className="text-center text-white fs-16 mb-0 pt-20 pb-20">
          &copy; {currentYear} Jakarta Asia Property, a subsidiary of PT Jardine
          Asia Pacific (Jardine Asia Pasific). All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
