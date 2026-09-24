import logo from 'assets/images/logo-white-en-lg.svg';
import facebookIcon from 'assets/images/sns/facebook.svg';
import igIcon from 'assets/images/sns/ig.svg';
import lineIcon from 'assets/images/sns/line.svg';
import { Link } from 'react-router';

const footerLinks = [
  {
    title: 'About Us',
    items: [{ label: '關於植感', link: '/about' }],
  },
  {
    title: 'Products',
    items: [
      { label: '所有商品', link: '/products' },
      { label: '配件商品', link: '/products?category=配件商品' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer bg-primary-500 py-12 py-lg-15">
      <div className="container">
        <div className="row mb-10 mb-lg-6">
          {/* <!-- 營業資訊 --> */}
          <section className="col-lg-4 order-lg-2 mb-10 mb-lg-0">
            <div className="mb-4 mb-lg-6">
              <a className="d-block pt-3 pb-2" href="index.html">
                <img src={logo} alt="Plantique Life" />
              </a>
            </div>
            <p className="text-white mb-2 d-flex align-items-center">
              <span className="material-symbols-rounded align-bottom me-2 me-lg-3 fs-6"> schedule </span>平日&ensp;
              <time dateTime="09:00">09:00</time>&thinsp;-&thinsp;<time dateTime="21:00">21:00</time>
            </p>
            <p className="text-white mb-4 mb-lg-6 d-flex align-items-center">
              <span className="material-symbols-rounded align-bottom me-2 me-lg-3 fs-6"> mail </span>
              <a href="mailto:PlaniqueLife@example.invalid" className="text-white">
                PlaniqueLife@gmail.com
              </a>
            </p>
            <div className="d-flex column-gap-4">
              <button className="btn custom-btn-social" type="button">
                <img className="custom-btn-icon" src={facebookIcon} alt="icon-facebook" />
              </button>
              <button className="btn custom-btn-social" type="button">
                <img className="custom-btn-icon" src={lineIcon} alt="icon-line" />
              </button>
              <button className="btn custom-btn-social" type="button">
                <img className="custom-btn-icon" src={igIcon} alt="icon-instagram" />
              </button>
            </div>
          </section>
          {/* <!-- 網站地圖 --> */}
          <nav className="col-lg-8 order-lg-1" aria-label="網站地圖">
            <div className="d-flex justify-content-around gap-lg-6 justify-content-lg-start text-center">
              {footerLinks.map(group => (
                <div key={group.title}>
                  <h2 className="fs-8 lh-base fw-medium noto-sans-tc text-primary-200 mb-4 mb-lg-6">{group.title}</h2>
                  <ul className="list-unstyled vstack gap-1 gap-lg-2">
                    {group.items.map(navItem => (
                      <li key={navItem.link}>
                        <Link className="link-white site-map-link" to={navItem.link}>
                          {navItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>
        {/* <!-- Copyright --> */}
        <div className="d-flex flex-column text-center justify-content-center flex-lg-row justify-content-lg-start align-items-center text-lg-start">
          <p className="text-white me-0 mb-lg-0 me-lg-6 mb-1">© 2025 PlantiqueLife All rights reserved.</p>
          <ul className="d-flex list-unstyled">
            <li className="me-3 me-lg-6">
              <a className="link-white" href="#">
                隱私權政策
              </a>
            </li>
            <li>
              <a className="link-white" href="#">
                使用者條款
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
