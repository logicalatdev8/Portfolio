import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="container">
        <p>© {new Date().getFullYear()} Portfolio. Crafted with React & React Router.</p>
      </div>
    </footer>
  );
}

export default Footer;
