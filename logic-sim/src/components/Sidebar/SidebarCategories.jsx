import React, { useState } from 'react';
import { Collapse } from 'react-collapse';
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
                    <div style={{ position: 'relative', marginBottom: '10px' }}>
                        <SidebarAnd />
                        <SidebarNand />
                    </div>
                    <div style={{ position: 'relative', marginBottom: '10px' }}>
                        <SidebarOr />
                        <SidebarNor />
                    </div>
                    <div style={{ position: 'relative', marginBottom: '10px' }}>
                        <SidebarBuffer />
                        <SidebarNot />
                    </div>
                    <div style={{ position: 'relative', marginBottom: '10px' }}>
                        <SidebarXor />
                        <SidebarXnor />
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
                    <div style={{ position: 'relative', marginBottom: '10px'}}>
                        <SidebarSwitch />
                        <SidebarButton />
                    </div>
                    <div style={{ position: 'relative', marginBottom: '10px'}}>
                        <SidebarLow />
                        <SidebarHigh />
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
                    <div style={{ position: 'relative', marginBottom: '10px'}}>
                        <SidebarLight />
                    </div>
                </div>
            </Collapse>
        </div>
    );
}