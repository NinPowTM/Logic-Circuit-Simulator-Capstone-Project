import React from 'react';
import './Navbar.css';
import { ModalNew, ModalSave, ModalOpen, ModalSettings, ModalHelp } from "./ModalAll";

export default function Navbar() {
    const [openNew, setOpenNew] = React.useState(false);
    const [openSave, setOpenSave] = React.useState(false);
    const [openOpen, setOpenOpen] = React.useState(false);
    const [openSettings, setOpenSettings] = React.useState(false);
    const [openHelp, setOpenHelp] = React.useState(false);

    const handleCloseNew = () => {
        setOpenNew(false);
    };

    const handleOpenNew = () => {
        setOpenNew(true);
    };
    const handleCloseSave = () => {
        setOpenSave(false);
    };

    const handleOpenSave = () => {
        setOpenSave(true);
    };
    const handleCloseOpen = () => {
        setOpenOpen(false);
    };

    const handleOpenOpen = () => {
        setOpenOpen(true);
    };
    const handleCloseSettings = () => {
        setOpenSettings(false);
    };

    const handleOpenSettings = () => {
        setOpenSettings(true);
    };
    const handleCloseHelp = () => {
        setOpenHelp(false);
    };

    const handleOpenHelp = () => {
        setOpenHelp(true);
    };
    return (
        <nav className='navbar'>
            <div className="navbar-left">
                <a href="/" className="logo">
                    Logic Circuit Simulator
                </a>
            </div>
            <div className="navbar-center">
                <ul className="nav-links">
                    <li>
                        <button type="button" onClick={handleOpenNew} style={{backgroundColor: 'white', height: '25px' }}>
                            New
                        </button>
                        <ModalNew isOpen={openNew} onClose={handleCloseNew}>
                            <>
                                <h3 style={{color: "black"}}>Ability to create new project coming soon!</h3>
                            </>
                        </ModalNew>
                        </li>
                    <li>
                        <button type="button" onClick={handleOpenSave} style={{backgroundColor: 'white', height: '25px' }}>
                            Save
                        </button>
                        <ModalSave isOpen={openSave} onClose={handleCloseSave}>
                            <>
                                <h3 style={{color: "black"}}>Ability to save project coming soon!</h3>
                            </>
                        </ModalSave>
                    </li>
                    <li>
                        <button type="button" onClick={handleOpenOpen} style={{backgroundColor: 'white', height: '25px' }}>
                            Open
                        </button>
                        <ModalOpen isOpen={openOpen} onClose={handleCloseOpen}>
                            <>
                                <h3 style={{color: "black"}}>Ability to open project coming soon!</h3>
                            </>
                        </ModalOpen>
                    </li>
                    <li>
                        <button type="button" onClick={handleOpenSettings} style={{backgroundColor: 'white', height: '25px' }}>
                            Settings
                        </button>
                        <ModalSettings isOpen={openSettings} onClose={handleCloseSettings}>
                            <>
                                <h3 style={{color: "black"}}>Settings menu coming soon!</h3>
                            </>
                        </ModalSettings>
                    </li>
                    <li>
                        <button type="button" onClick={handleOpenHelp} style={{backgroundColor: 'white', height: '25px' }}>
                            Help
                        </button>
                        <ModalHelp isOpen={openHelp} onClose={handleCloseHelp}>
                            <>
                                <h3 style={{color: "black"}}>Help menu coming soon!</h3>
                            </>
                        </ModalHelp>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
