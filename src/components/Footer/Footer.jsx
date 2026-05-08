

import { Link } from 'react-router-dom';

const Footer = () => {

    return (
        <div className=" bg-[#F9F9F9] ">
            <footer className="footer px-2 py-4 max-w-7xl m-auto  text-base-content">
                <nav className="">
                    <header className="footer-title">Services</header>
                    <Link to="/serviceDetail/1" className="link link-hover">Hata Yoga</Link>
                    <Link to="/serviceDetail/2" className="link link-hover">Yin Yoga</Link>
                    <Link to="/serviceDetail/3" className="link link-hover">Yoga Restorative</Link>
                    <Link to="/serviceDetail/4" className="link link-hover">Yoga Kundalini</Link>
                </nav>
                <nav>
                    <header className="footer-title">Company</header>
                    <Link to="/yogasuthra" className="link link-hover">About us</Link>
                    <Link to="/contactus" className="link link-hover">Contact</Link>
                    <Link to="/jobs" className="link link-hover">Jobs</Link>
                </nav>
                <nav>
                    <header className="footer-title">Legal</header>

                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Cookie policy</a>
                </nav>
            </footer>

        </div>
    );
};

export default Footer;