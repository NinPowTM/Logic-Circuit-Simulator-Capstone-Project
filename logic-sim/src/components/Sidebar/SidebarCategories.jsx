import React, { useState } from 'react';
import { Collapse } from 'react-collapse';
import "./SidebarCategories.css";
import { SidebarAnd, SidebarNand, SidebarOr, SidebarNor, SidebarBuffer, SidebarNot, SidebarXor, SidebarXnor, SidebarSwitch, SidebarButton, SidebarLow, SidebarHigh, SidebarLight } from './SidebarElements';

export function SidebarGateCategory() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '0px', maxWidth: '600px', margin: '-20px' }}>
            <h2>Logic Gates</h2>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'absolute',
                    right: '-30px',
                    top: '5px',
                    padding: '5px 10px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginBottom: '10px'
                }}
            >
                {isOpen ? '^' : 'v'}
            </button>
            <Collapse isOpened={isOpen}>
                <div style={{
                    position: 'relative',
                    right: '-40px',
                    padding: '20px',
                    backgroundColor: '#f8f9fa',
                    border: '6px solid #ddd',
                    borderRadius: '0px'
                }}>
                    <div className="category">
                        <ul className="category-element">
                            <li>
                                <SidebarAnd />
                            </li>
                            <li>
                                <SidebarNand />
                            </li>
                        </ul>
                    </div>
                    <div className="category">
                        <ul className="category-element">
                            <li>
                                <SidebarOr />
                            </li>
                            <li>
                                <SidebarNor />
                            </li>
                        </ul>
                    </div>
                    <div className="category">
                        <ul className="category-element">
                            <li>
                                <SidebarBuffer />
                            </li>
                            <li>
                                <SidebarNot />
                            </li>
                        </ul>
                    </div>
                    <div className="category">
                        <ul className="category-element">
                            <li style={{ position: 'relative', right: '8px' }}>
                                <SidebarXor />
                            </li>
                            <li style={{ position: 'relative', right: '20px' }}>
                                <SidebarXnor />
                            </li>
                        </ul>
                    </div>
                </div>
            </Collapse>
        </div>
    );
}

export function SidebarInputCategory() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '10px', maxWidth: '600px', margin: '-20px' }}>
            <h2>Inputs</h2>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'absolute',
                    right: '-30px',
                    top: '38px',
                    padding: '5px 10px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginBottom: '10px'
                }}
            >
                {isOpen ? '^' : 'v'}
            </button>
            <Collapse isOpened={isOpen}>
                <div style={{
                    position: 'relative',
                    right: '-40px',
                    padding: '20px',
                    backgroundColor: '#f8f9fa',
                    border: '6px solid #ddd',
                    borderRadius: '4px'
                }}>
                    <div className="category">
                        <ul className="category-element">
                          <li style={{ position: 'relative', right: '16px' }}>
                                <SidebarSwitch />
                          </li>
                          <li style={{ position: 'relative', right: '28px' }}>
                                <SidebarButton />
                          </li>
                        </ul>
                    </div>
                    <div className="category">
                        <ul className="category-element">
                            <li style={{ position: 'relative', right: '10px' }}>
                                <SidebarLow />
                            </li>
                            <li style={{ position: 'relative', right: '12px' }}>
                                <SidebarHigh />
                            </li>
                        </ul>
                    </div>
                </div>
            </Collapse>
        </div>
    );
}

export function SidebarOutputCategory() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '10px', maxWidth: '600px', margin: '-20px' }}>
            <h2>Outputs</h2>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'absolute',
                    right: '-30px',
                    top: '38px',
                    padding: '5px 10px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginBottom: '10px'
                }}
            >
                {isOpen ? '^' : 'v'}
            </button>
            <Collapse isOpened={isOpen}>
                <div style={{
                    position: 'relative',
                    right: '-40px',
                    padding: '20px',
                    backgroundColor: '#f8f9fa',
                    border: '6px solid #ddd',
                    borderRadius: '4px'
                }}>
                    <div className="category">
                        <ul className="category-element">
                            <li style={{ position: 'relative', right: '14px' }}>
                                <SidebarLight />
                            </li>
                        </ul>
                    </div>
                </div>
            </Collapse>
        </div>
    );
}