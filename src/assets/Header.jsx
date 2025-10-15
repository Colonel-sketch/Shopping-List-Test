import React from 'react';
function Header(){
  return (
  <header>
    <h1>Shopping List Manager</h1>
    <nav>
        <div>
            <h2>Popular Shopping websites</h2>
        </div>
        <ul>
            <li><a href="https://www.safeway.com/">Safeway</a></li>
            <li><a href="https://www.walmart.com/">Walmart</a></li>
            <li><a href="https://www.target.com/">Target</a></li>
            <li><a href="https://www.amazon.com/">Amazon</a></li>
        </ul>
    </nav>
    <hr></hr>
  </header>

  );
}

export default Header;