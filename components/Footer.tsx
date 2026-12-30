import { companyPath, researchPath } from '../site';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import { Brand } from './Navbar';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-links">
          <div>
            <Brand />
            <a href="mailto:info@genovotech.com">info@genovotech.com</a>
          </div>
          <div>
            <strong>Explore</strong>
            <Link to={companyPath('/products')}>Products</Link>
            <Link to={researchPath}>Research</Link>
            <Link to={companyPath('/blog')}>Blog</Link>
          </div>
          <div>
            <strong>Company</strong>
            <Link to={companyPath('/about')}>About us</Link>
            <Link to={companyPath('/team')}>Team</Link>
            <Link to={companyPath('/careers')}>Careers</Link>
            <Link to={companyPath('/contact')}>Contact</Link>
          </div>
          <div>
            <strong>Connect</strong>
            <a href={SOCIAL_LINKS.github}>
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={SOCIAL_LINKS.linkedin}>
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={SOCIAL_LINKS.twitter}>
              X <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="fine">
          <span>© {new Date().getFullYear()} Genovo Technologies Ltd</span>
          <Link to={companyPath('/privacy')}>Privacy Policy</Link>
          <Link to={companyPath('/terms')}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
