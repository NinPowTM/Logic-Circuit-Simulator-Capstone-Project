import './App.css';
import './Workspace.css';
import './Navbar.css';
import './Sidebar.css';
import "./SidebarCategories.css";
import andMain from './images/andmain.png';
import nandMain from './images/nandmain.png';
import orMain from "./images/ormain.png";
import norMain from './images/normain.png';
import bufferMain from "./images/buffermain.png";
import notMain from "./images/notmain.png";
import xorMain from "./images/xormain.png";
import xnorMain from "./images/xnormain.png";
import switchoff from "./images/switchoff.png";
import buttonoff from "./images/buttonoff.png";
import lowsignal from "./images/lowsignal.png";
import highsignal from "./images/highsignal.png";
import lightbulboff from "./images/lightbulboff.png";
import React, {useState} from "react";
import { slide as Menu } from 'react-burger-menu';
import { Collapse } from 'react-collapse';

function ModalNew ({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <div
                style={{
                    background: "white",
                    height: 120,
                    width: 300,
                    margin: "auto",
                    padding: "2%",
                    border: "2px solid #000",
                    borderRadius: "10px",
                    boxShadow: "2px solid black",
                }}
            >
                {children}
            </div>
        </div>
    );
}

function ModalSave ({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <div
                style={{
                    background: "white",
                    height: 120,
                    width: 300,
                    margin: "auto",
                    padding: "2%",
                    border: "2px solid #000",
                    borderRadius: "10px",
                    boxShadow: "2px solid black",
                }}
            >
                {children}
            </div>
        </div>
    );
}

function ModalOpen ({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <div
                style={{
                    background: "white",
                    height: 120,
                    width: 300,
                    margin: "auto",
                    padding: "2%",
                    border: "2px solid #000",
                    borderRadius: "10px",
                    boxShadow: "2px solid black",
                }}
            >
                {children}
            </div>
        </div>
    );
}

function ModalSettings ({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <div
                style={{
                    background: "white",
                    height: 120,
                    width: 300,
                    margin: "auto",
                    padding: "2%",
                    border: "2px solid #000",
                    borderRadius: "10px",
                    boxShadow: "2px solid black",
                }}
            >
                {children}
            </div>
        </div>
    );
}

function ModalHelp ({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <div
                style={{
                    background: "white",
                    height: 120,
                    width: 300,
                    margin: "auto",
                    padding: "2%",
                    border: "2px solid #000",
                    borderRadius: "10px",
                    boxShadow: "2px solid black",
                }}
            >
                {children}
            </div>
        </div>
    );
}


function Navbar() {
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
function Workspace() {

    const COMPONENT_TYPES = {
        AND: {label: "AND", inputs: 2, evaluate: ([a, b]) => a && b},
        OR: {label: "OR", inputs: 2, evaluate: ([a, b]) => a || b},
        NOT: {label: "NOT", inputs: 1, evaluate: ([a]) => !a},
        XOR: {label: "XOR", inputs: 2, evaluate: ([a, b]) => a !== b},
    };

    const BOX_WIDTH = 80;
    const BOX_HEIGHT = 50;
    const PIN_SIZE = 12;
    const PIN_GRAB_DISTANCE = 15;

    const [isOpenLogic, setIsOpenLogic] = useState(true);
    const [isOpenInput, setIsOpenInput] = useState(true);
    const [isOpenOutput, setIsOpenOutput] = useState(true);


    function SidebarAnd() {
        return (
            <img onClick={() => addComponent(COMPONENT_TYPES.AND.label)} src={andMain} alt="" height={64} width={64}  />
        );
    }

    function SidebarNand() {
        return (
            <img src={nandMain} alt="" height={64} width={76} />
        );
    }

    function SidebarOr() {
        return (
            <img onClick={() => addComponent(COMPONENT_TYPES.OR.label)} src={orMain} alt="" height={64} width={64} />
        );
    }

    function SidebarNor() {
        return (
            <img src={norMain} alt="" height={64} width={76} />
        );
    }

    function SidebarBuffer() {
        return (
            <img src={bufferMain} alt="" height={64} width={64} />
        );
    }

    function SidebarNot() {
        return (
            <img onClick={() => addComponent(COMPONENT_TYPES.NOT.label)} src={notMain} alt="" height={64} width={76} />
        );
    }

    function SidebarXor() {
        return (
            <img onClick={() => addComponent(COMPONENT_TYPES.XOR.label)} src={xorMain} alt="" height={64} width={76} />
        );
    }

    function SidebarXnor() {
        return (
            <img src={xnorMain} alt="" height={64} width={88} />
        );
    }

    function SidebarSwitch() {
        return (
            <img src={switchoff} alt="" height={64} width={80} />
        );
    }

    function SidebarButton() {
        return (
            <img src={buttonoff} alt="" height={64} width={64} />
        );
    }

    function SidebarLow() {
        return (
            <img src={lowsignal} alt="" height={64} width={64} />
        );
    }

    function SidebarHigh() {
        return (
            <img src={highsignal} alt="" height={64} width={64} />
        );
    }

    function SidebarLight() {
        return (
            <img src={lightbulboff} alt="" height={64} width={64} />
        );
    }

    function inputPinY(index, count) {
        return (BOX_HEIGHT * (index + 1)) / (count + 1);
    }

    function getInputPin(component, index) {
        const count = COMPONENT_TYPES[component.type].inputs;
        return {x: component.x, y: component.y + inputPinY(index, count)};
    }

    function getOutputPin(component) {
        return {x: component.x + BOX_WIDTH, y: component.y + BOX_HEIGHT / 2};
    }

    const pinStyle = {
        position: "absolute",
        width: PIN_SIZE,
        height: PIN_SIZE,
        boxSizing: "border-box",
        borderRadius: "50%",
        backgroundColor: "white",
        border: "2px solid black",
    };

    // how a component looks like
    function ComponentBox({type, style, onClick, onMouseDown, onOutputMouseDown}) {
        const inputCount = COMPONENT_TYPES[type].inputs;

        return (
            <div
                onClick={onClick}
                onMouseDown={onMouseDown}
                style={{
                    position: "relative",
                    width: BOX_WIDTH + "px",
                    height: BOX_HEIGHT + "px",
                    backgroundColor: "gray",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    userSelect: "none",
                    ...style,
                }}
            >
                {COMPONENT_TYPES[type].label}

                {Array.from({length: inputCount}, (_, index) => (
                    <div
                        key={index}
                        style={{
                            ...pinStyle,
                            left: -PIN_SIZE / 2,
                            top: inputPinY(index, inputCount) - PIN_SIZE / 2,
                        }}
                    />
                ))}

                <div
                    onMouseDown={onOutputMouseDown}
                    style={{
                        ...pinStyle,
                        right: -PIN_SIZE / 2,
                        top: BOX_HEIGHT / 2 - PIN_SIZE / 2,
                        cursor: onOutputMouseDown ? "crosshair" : undefined,
                    }}
                />
            </div>
        );
    }

    const [components, setComponents] = useState([]);
    const [connections, setConnections] = useState([]);
    const [pendingLine, setPendingLine] = useState(null);

    function addComponent(type) {
        const newComponent = {
            id: Date.now(),
            type: type,
            x: 800,
            y: 300,
        };

        setComponents([...components, newComponent]);
    }

    function moveComponent(id, x, y) {
        setComponents((previous) =>
            previous.map((component) =>
                component.id === id ? {...component, x: x, y: y} : component
            )
        );
    }

    function startDrag(event, component) {
        const startX = event.clientX - component.x;
        const startY = event.clientY - component.y;

        function move(event) {
            moveComponent(component.id, event.clientX - startX, event.clientY - startY);
        }

        function stop() {
            document.removeEventListener("mousemove", move);
            document.removeEventListener("mouseup", stop);
        }

        document.addEventListener("mousemove", move);
        document.addEventListener("mouseup", stop);
    }

    function findInputPinNear(x, y, ignoreId) {
        for (const component of components) {
            if (component.id === ignoreId) continue;

            const count = COMPONENT_TYPES[component.type].inputs;
            for (let pin = 0; pin < count; pin++) {
                const spot = getInputPin(component, pin);
                const distance = Math.hypot(spot.x - x, spot.y - y);
                if (distance < PIN_GRAB_DISTANCE) {
                    return {componentId: component.id, pin: pin};
                }
            }
        }
        return null;
    }

    function startConnecting(event, fromComponent) {
        event.stopPropagation();
        const start = getOutputPin(fromComponent);

        setPendingLine({from: start, to: {x: event.clientX, y: event.clientY}});

        function follow(event) {
            setPendingLine({from: start, to: {x: event.clientX, y: event.clientY}});
        }

        function release(event) {
            document.removeEventListener("mousemove", follow);
            document.removeEventListener("mouseup", release);
            setPendingLine(null);

            const target = findInputPinNear(event.clientX, event.clientY, fromComponent.id);
            if (!target) return;

            setConnections((previous) => [
                ...previous.filter(
                    (c) => !(c.toId === target.componentId && c.toPin === target.pin)
                ),
                {
                    id: Date.now(),
                    fromId: fromComponent.id,
                    toId: target.componentId,
                    toPin: target.pin,
                },
            ]);
        }

        document.addEventListener("mousemove", follow);
        document.addEventListener("mouseup", release);
    }


    return (
        <div className="workspace" >
            <Menu
                right={false}           // Show from right instead of left
                width={360}             // Width of the sidebar
                isOpen={true}          // Control open state programmatically
                noOverlay={true}       // Disable overlay
                disableCloseOnEsc={true} // Disable closing with ESC key
                disableAutoFocus={false} // Disable auto-focus when opened
                customCrossIcon={false} // Custom cross icon
                customBurgerIcon={false} // Custom burger icon
            >
                <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '0px', maxWidth: '600px', margin: '-20px' }}>
                    <h2 style={{ position: 'relative', left: '45px' }} >Logic Gates</h2>
                    <button
                        onClick={() => setIsOpenLogic(!isOpenLogic)}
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
                        {isOpenLogic ? '^' : 'v'}
                    </button>
                    <Collapse isOpened={isOpenLogic}>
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
                <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '10px', maxWidth: '600px', margin: '-20px' }}>
                    <h2 style={{ position: 'relative', left: '45px' }} >Inputs</h2>
                    <button
                        onClick={() => setIsOpenInput(!isOpenInput)}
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
                        {isOpenInput ? '^' : 'v'}
                    </button>
                    <Collapse isOpened={isOpenInput}>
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
                <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '10px', maxWidth: '600px', margin: '-20px' }}>
                    <h2 style={{ position: 'relative', left: '45px' }} >Outputs</h2>
                    <button
                        onClick={() => setIsOpenOutput(!isOpenOutput)}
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
                        {isOpenOutput ? '^' : 'v'}
                    </button>
                    <Collapse isOpened={isOpenOutput}>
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
            </Menu>
            <div id="workspace" style={{width: "100vw", height: "91.9vh", position: "relative"}}>
                <svg
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: "100%",
                        height: "100%",
                        pointerEvents: "none",
                    }}
                >
                    {connections.map((connection) => {
                        const from = components.find((c) => c.id === connection.fromId);
                        const to = components.find((c) => c.id === connection.toId);
                        const start = getOutputPin(from);
                        const end = getInputPin(to, connection.toPin);

                        return (
                            <line
                                key={connection.id}
                                x1={start.x}
                                y1={start.y}
                                x2={end.x}
                                y2={end.y}
                                stroke="black"
                                strokeWidth="2"
                            />
                        );
                    })}

                    {pendingLine && (
                        <line
                            x1={pendingLine.from.x}
                            y1={pendingLine.from.y}
                            x2={pendingLine.to.x}
                            y2={pendingLine.to.y}
                            stroke="black"
                            strokeWidth="2"
                            strokeDasharray="5 4"
                        />
                    )}
                </svg>

                {components.map((component) => (
                    <ComponentBox
                        key={component.id}
                        type={component.type}
                        onMouseDown={(event) => startDrag(event, component)}
                        onOutputMouseDown={(event) => startConnecting(event, component)}
                        style={{
                            position: "absolute",
                            left: component.x,
                            top: component.y,
                            cursor: "grab",
                        }}
                    />
                ))}
            </div>
        </div>

    )
}

function App() {
  return (
    <div className="App">
        <Navbar />
        <Workspace />
      <header className="App-header">
      </header>
    </div>
  );
}


export default App;
