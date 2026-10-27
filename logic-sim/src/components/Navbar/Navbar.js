import React from 'react';
import './Navbar.css';

export default function Navbar() {
    return (
        <nav className='navbar'>
            <div className="navbar-left">
                <a href="/" className="logo">
                    Logic Circuit Simulator
                </a>
            </div>
            <div className="navbar-center">
                <ul className="nav-links">
                    <li><a href="/new">New</a></li>
                    <li><a href="/save">Save</a></li>
                    <li><a href="/open">Open</a></li>
                    <li><a href="/settings">Settings</a></li>
                    <li><a href="/help">Help</a></li>
                </ul>
            </div>
        </nav>
    );
}
