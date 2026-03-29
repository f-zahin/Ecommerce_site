import React from 'react'
import '../componentStyles/Footer.css';
import {GitHub, Instagram, LinkedIn, Mail, Phone, YouTube} from '@mui/icons-material';

const Footer = () => {
  return (
    <footer className='footer'>
        <div className="footer-container">
          {/* Section 1 */}
          <div className='footer-section contact'>
            <h3>Contact Us</h3>
            <p><Phone fontSize='small'/> Pone:0794680640  </p>
            <p><Mail fontSize='small'/> Email:f.zahin2017@gmail.com</p>
          </div>
          {/* section 2*/}
          <div className='footer-section social'>
            <h3>Follow me</h3>
            <div className="social-links">
            <a href='' target='_blank'><GitHub fontSize='small'/></a>
            <a href='' target='_blank'><LinkedIn fontSize='small'/></a>
            <a href='' target='_blank'><YouTube fontSize='small'/></a>
            <a href='' target='_blank'><Instagram fontSize='small'/></a>
            </div>
          </div>
          {/* section 3 */}

          <div className='footer-section about'>
          <h3>About</h3>
          <p>Providing web Tutorials and Working on web Projects mostly hep you grows your skills</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>@copy; 2026 ZahinCoding Allrights reserved</p>
          
        </div>
    </footer>
  ) 
}

export default Footer
