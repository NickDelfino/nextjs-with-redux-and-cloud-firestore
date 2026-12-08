import React from 'react';
import Link from 'next/link';
;
import Head from './Head';

//Basic nav component.
const Nav = () => (
    <nav className='navbar navbar-default' style={{ background: '#fff', margin: '0' }}>
      <Head  title={'Post It'} />
      <div className='navbar-header'>
        <div className='navbar-brand'>
          <a href="/">
            <img className="logo-item" src="/static/favicon.ico"/>
            Post It
          </a>
        </div>
      </div>
      <style jsx>{`
          nav.navbar.navbar-default{
            margin: 0;
            border-radius: 0;
          }

          .navbar-brand {
              display: flex;
              align-items: center;
              color: lightgray;
          }
          .navbar-brand:hover {
              color: lightgray;
          }
          .navbar-brand>img {
              margin-right: 5px;
          }

          .navbar-link{
              text-decoration: none;
          }

          .logo-item{
              width: 30px;
              height: 30px;
          }
          `}
      </style>
    </nav>
);

export default Nav
