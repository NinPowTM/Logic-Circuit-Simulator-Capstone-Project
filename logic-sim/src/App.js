import './App.css';
import './Workspace.css';
import './Navbar.css';
import './Sidebar.css';
import "./SidebarCategories.css";
import "./Hintbar.css";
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
import React, { useState, useEffect } from "react";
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
        AND:    { label: "AND",    inputs: 2, hasOutput: true,  evaluate: ([a, b]) => a && b },
        NAND:    { label: "NAND",    inputs: 2, hasOutput: true,  evaluate: ([a, b]) => !(a && b) },
        OR:     { label: "OR",     inputs: 2, hasOutput: true,  evaluate: ([a, b]) => a || b },
        NOR:     { label: "NOR",     inputs: 2, hasOutput: true,  evaluate: ([a, b]) => !(a || b) },
        BUFFER:    { label: "Buffer",    inputs: 1, hasOutput: true,  evaluate: ([a]) => a },
        NOT:    { label: "NOT",    inputs: 1, hasOutput: true,  evaluate: ([a]) => !a },
        XOR:    { label: "XOR",    inputs: 2, hasOutput: true,  evaluate: ([a, b]) => a !== b },
        XNOR:    { label: "XNOR",    inputs: 2, hasOutput: true,  evaluate: ([a, b]) => !(a !== b) },
        BUTTON: { label: "Button", inputs: 0, hasOutput: true,  evaluate: (inputs, component) => component.pressed },
        LIGHT:  { label: "Light",  inputs: 1, hasOutput: false, evaluate: ([a]) => a },
        SWITCH:   { label: "Switch",   inputs: 0, hasOutput: true, evaluate: (inputs, component) => component.on },
        LOW: { label: "0", inputs: 0, hasOutput: true, evaluate: () => false },
        HIGH: { label: "1", inputs: 0, hasOutput: true, evaluate: () => true },
        TIMED:    { label: "Timed",    inputs: 0, hasOutput: true, evaluate: (inputs, component, seconds) => seconds % 3 === 0 },
    };
    const SHOWS_STATE = ["LIGHT", "SWITCH", "TIMED"];

    const BOX_WIDTH = 80;
    const BOX_HEIGHT = 50;
    const PIN_SIZE = 12;
    const PIN_GRAB_DISTANCE = 15;
    const CLICK_WIGGLE = 3;

    const [isOpenLogic, setIsOpenLogic] = useState(true);
    const [isOpenInput, setIsOpenInput] = useState(true);
    const [isOpenOutput, setIsOpenOutput] = useState(true);

    const [hintText, setHintText] = useState("Placeholder!");


    function SidebarAnd() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("AND Gate: Outputs a HIGH signal while only receiving HIGH signals.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "AND")}
                src={andMain} alt="" height={64} width={64}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarNand() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("NAND Gate: Outputs a HIGH signal while receiving at least one LOW signal.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "NAND")}
                src={nandMain} alt="" height={64} width={76}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarOr() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("OR Gate: Outputs a HIGH signal while receiving at least one HIGH signal.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "OR")}
                src={orMain} alt="" height={64} width={64}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarNor() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("NOR Gate: Outputs a HIGH signal while only receiving LOW signals.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "NOR")}
                src={norMain} alt="" height={64} width={76}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarBuffer() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("Buffer Gate: Outputs a HIGH signal while receiving a HIGH signal.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "BUFFER")}
                src={bufferMain} alt="" height={64} width={64}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarNot() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("NOT Gate: Outputs a HIGH signal while receiving a LOW signal.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "NOT")}
                src={notMain} alt="" height={64} width={76}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarXor() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("XOR Gate: Outputs a HIGH signal while receiving an odd amount of HIGH signals.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "XOR")}
                src={xorMain} alt="" height={64} width={76}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarXnor() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("XNOR Gate: Outputs a HIGH signal while receiving an even amount of HIGH signals.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "XNOR")}
                src={xnorMain} alt="" height={64} width={88}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarSwitch() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("Switch: Toggles between constant HIGH and LOW signal output when clicked.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "SWITCH")}
                src={switchoff} alt="" height={64} width={80}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarButton() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("Button: Outputs a HIGH signal while left click is held down on the button.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "BUTTON")}
                src={buttonoff} alt="" height={64} width={64}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarLow() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("Low Constant: Outputs a constant LOW signal.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "LOW")}
                src={lowsignal} alt="" height={64} width={64}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarHigh() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("High Constant: Outputs a constant HIGH signal.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "HIGH")}
                src={highsignal} alt="" height={64} width={64}
                style={{cursor: 'pointer'}}
            />
        );
    }

    function SidebarLight() {
        return (
            <img
                draggable={'false'}
                onMouseEnter={() => showHintbar("Light: Lights up while receiving a HIGH signal.")}
                onMouseLeave={() => hideHintbar()}
                onMouseDown={(event) => addComponent(event, "LIGHT")}
                src={lightbulboff} alt="" height={64} width={64}
                style={{cursor: 'pointer'}} />
        );
    }

    function showHintbar(text) {
        setHintText(text);
        const el = document.querySelector('.hintbar');
        el.style.opacity = '100%';
    }

    function hideHintbar() {
        setHintText("");
        const el = document.querySelector('.hintbar');
        el.style.opacity = '0%';
    }

    // Height of an input dot within the box. Dots are spaced evenly down the left edge.
    function inputPinY(index, count) {
        return (BOX_HEIGHT * (index + 1)) / (count + 1);
    }

    // Where an input dot is on the workspace
    function getInputPin(component, index) {
        const count = COMPONENT_TYPES[component.type].inputs;
        return { x: component.x, y: component.y + inputPinY(index, count) };
    }

    // Where the output dot is on the workspace
    function getOutputPin(component) {
        return { x: component.x + BOX_WIDTH, y: component.y + BOX_HEIGHT / 2 };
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

    // how a component looks like. "lit" is only used by the light.
    function ComponentBox({ type, lit, style, onClick, onMouseDown, onOutputMouseDown }) {
        const inputCount = COMPONENT_TYPES[type].inputs;

        return (
            <div
                onClick={onClick}
                onMouseDown={onMouseDown}
                style={{
                    position: "relative", // so the dots can be placed on the box's edges
                    width: BOX_WIDTH + "px",
                    height: BOX_HEIGHT + "px",
                    backgroundColor: lit ? "yellow" : "gray",
                    color: lit ? "black" : "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    userSelect: "none",
                    ...style,
                }}
            >
                {COMPONENT_TYPES[type].label}

                {/* input dots, left edge */}
                {Array.from({ length: inputCount }, (_, index) => (
                    <div
                        key={index}
                        style={{
                            ...pinStyle,
                            left: -PIN_SIZE / 2,
                            top: inputPinY(index, inputCount) - PIN_SIZE / 2,
                        }}
                    />
                ))}

                {COMPONENT_TYPES[type].hasOutput && (
                    <div
                        onMouseDown={onOutputMouseDown}
                        style={{
                            ...pinStyle,
                            right: -PIN_SIZE / 2,
                            top: BOX_HEIGHT / 2 - PIN_SIZE / 2,
                            cursor: onOutputMouseDown ? "crosshair" : undefined,
                        }}
                    />
                )}
            </div>
        );
    }

    const [components, setComponents] = useState([]);
    const [connections, setConnections] = useState([]);
    const [pendingLine, setPendingLine] = useState(null);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
        return () => clearInterval(timer);
    }, []);

    function addComponent(event, type) {
        let ID = Date.now();
        const newComponent = {
            id: ID,
            type: type,
            x: event.clientX - 35,
            y: event.clientY - 90,
            pressed: false,
            on: false, // NEW CODE START NEW CODE END
        };

        setComponents([...components, newComponent]);
        startDrag(event, newComponent);
    }

    function updateComponent(id, changes) {
        setComponents((previous) =>
            previous.map((component) =>
                component.id === id ? { ...component, ...changes } : component
            )
        );
    }

    function startDrag(event, component) {
        const startX = event.clientX - component.x;
        const startY = event.clientY - component.y;
        const isButton = component.type === "BUTTON";
        const isSwitch = component.type === "SWITCH";
        let moved = false;

        // pressing a button sends its signal for as long as the mouse is held down
        if (isButton) updateComponent(component.id, { pressed: true });

        function move(event) {
            const x = event.clientX - startX;
            const y = event.clientY - startY;
            const changes = { x: x, y: y };

            // if the mouse has moved more than a wiggle, this is a drag, not a press
            if (isButton && Math.hypot(x - component.x, y - component.y) > CLICK_WIGGLE) {
                changes.pressed = false;
            }

            if (Math.hypot(x - component.x, y - component.y) > CLICK_WIGGLE) {
                moved = true;
            }

            updateComponent(component.id, changes);
        }

        function stop() {
            if (isButton) updateComponent(component.id, { pressed: false });
            if (isSwitch && !moved) updateComponent(component.id, { on: !component.on });
            document.removeEventListener("mousemove", move);
            document.removeEventListener("mouseup", stop);
            hideHintbar();
        }

        document.addEventListener("mousemove", move);
        document.addEventListener("mouseup", stop);
    }

    function outputOf(component, seen = []) {
        if (seen.includes(component.id)) return false;

        const inputValues = [];
        for (let pin = 0; pin < COMPONENT_TYPES[component.type].inputs; pin++) {
            const wire = connections.find(
                (c) => c.toId === component.id && c.toPin === pin
            );
            const source = wire && components.find((c) => c.id === wire.fromId);
            inputValues.push(source ? outputOf(source, [...seen, component.id]) : false);
        }

        return COMPONENT_TYPES[component.type].evaluate(inputValues, component, seconds);
    }

    // Look for an input dot near the given spot (ignoring the component we started from)
    function findInputPinNear(x, y, ignoreId) {
        for (const component of components) {
            if (component.id === ignoreId) continue;

            const count = COMPONENT_TYPES[component.type].inputs;
            for (let pin = 0; pin < count; pin++) {
                const spot = getInputPin(component, pin);
                const distance = Math.hypot(spot.x - x, spot.y - y);
                if (distance < PIN_GRAB_DISTANCE) {
                    return { componentId: component.id, pin: pin };
                }
            }
        }
        return null;
    }

    function startConnecting(event, fromComponent) {
        event.stopPropagation(); // otherwise this would also start dragging the component
        const start = getOutputPin(fromComponent);

        setPendingLine({ from: start, to: { x: (event.clientX), y: (event.clientY - 60) } });

        function follow(event) {
            setPendingLine({ from: start, to: { x: (event.clientX), y: (event.clientY - 60) } });
        }

        function release(event) {
            document.removeEventListener("mousemove", follow);
            document.removeEventListener("mouseup", release);
            setPendingLine(null);

            const target = findInputPinNear(event.clientX, (event.clientY - 60), fromComponent.id);
            if (!target) return; // let go over empty space, so no connection

            setConnections((previous) => [
                // an input dot can only have one wire, so replace any existing one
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
                <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '5px', maxWidth: '600px', margin: '-20px' }}>
                    <div style={{display: 'inline-block', backgroundColor: '#007bff', width: '290px', height: '45px', left: '40px', top: '10px', position: 'relative'}}>
                        <h2 style={{ position: 'relative', left: '20px', bottom: '18px', color: '#ffffff' }} >Logic Gates</h2>
                        <button
                            onClick={() => setIsOpenLogic(!isOpenLogic)}
                            style={{
                                position: 'absolute',
                                right: '10px',
                                top: '10px',
                                padding: '5px 10px',
                                backgroundColor: '#ffffff',
                                color: '#007bff',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                marginBottom: '10px',
                                fontSize: '15px'
                            }}
                        >
                            {isOpenLogic ? '-' : '+'}
                        </button>
                    </div>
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
                                        <h3 style={{ position: "absolute", top: "40px", left: "35px" }}>AND</h3>
                                    </li>
                                    <li>
                                        <SidebarNand />
                                        <h3 style={{ position: "absolute", top: "40px", right: "42px" }}>NAND</h3>
                                    </li>
                                </ul>
                            </div>
                            <div className="category">
                                <ul className="category-element">
                                    <li>
                                        <SidebarOr />
                                        <h3 style={{ position: "absolute", top: "40px", left: "40px" }}>OR</h3>
                                    </li>
                                    <li>
                                        <SidebarNor />
                                        <h3 style={{ position: "absolute", top: "40px", right: "52px" }}>NOR</h3>
                                    </li>
                                </ul>
                            </div>
                            <div className="category">
                                <ul className="category-element">
                                    <li>
                                        <SidebarBuffer />
                                        <h3 style={{ position: "absolute", top: "40px", left: "28px" }}>Buffer</h3>
                                    </li>
                                    <li>
                                        <SidebarNot />
                                        <h3 style={{ position: "absolute", top: "40px", right: "52px" }}>NOT</h3>
                                    </li>
                                </ul>
                            </div>
                            <div className="category">
                                <ul className="category-element">
                                    <li style={{ position: 'relative', right: '8px' }}>
                                        <SidebarXor />
                                        <h3 style={{ position: "absolute", top: "40px", left: "10px" }}>XOR</h3>
                                    </li>
                                    <li style={{ position: 'relative', right: '20px' }}>
                                        <SidebarXnor />
                                        <h3 style={{ position: "absolute", top: "40px", right: "20px" }}>XNOR</h3>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Collapse>
                </div>
                <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '5px', maxWidth: '600px', margin: '-20px' }}>
                    <div style={{display: 'inline-block', backgroundColor: '#007bff', width: '290px', height: '45px', left: '40px', top: '10px', position: 'relative'}}>
                        <h2 style={{ position: 'relative', left: '20px', bottom: '18px', color: '#ffffff' }} >Inputs</h2>
                        <button
                            onClick={() => setIsOpenInput(!isOpenInput)}
                            style={{
                                position: 'absolute',
                                right: '10px',
                                top: '10px',
                                padding: '5px 10px',
                                backgroundColor: '#ffffff',
                                color: '#007bff',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                marginBottom: '10px',
                                fontSize: '15px'
                            }}
                        >
                            {isOpenInput ? '-' : '+'}
                        </button>
                    </div>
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
                                        <h3 style={{ position: "absolute", top: "40px", left: "5px" }}>Switch</h3>
                                    </li>
                                    <li style={{ position: 'relative', right: '28px' }}>
                                        <SidebarButton />
                                        <h3 style={{ position: "absolute", top: "40px", right: "-1px" }}>Button</h3>
                                    </li>
                                </ul>
                            </div>
                            <div className="category">
                                <ul className="category-element">
                                    <li style={{ position: 'relative', right: '10px' }}>
                                        <SidebarLow />
                                        <h3 style={{ position: "absolute", top: "40px", left: "10px" }}>Low</h3>
                                    </li>
                                    <li style={{ position: 'relative', right: '12px' }}>
                                        <SidebarHigh />
                                        <h3 style={{ position: "absolute", top: "40px", right: "8px" }}>High</h3>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Collapse>
                </div>
                <div style={{ position: 'relative', left: '-45px', top: '-40px', padding: '5px', paddingBottom: "80px", maxWidth: '600px', margin: '-20px' }}>
                    <div style={{display: 'inline-block', backgroundColor: '#007bff', width: '290px', height: '45px', left: '40px', top: '10px', position: 'relative'}}>
                        <h2 style={{ position: 'relative', left: '20px', bottom: '18px', color: '#ffffff' }} >Outputs</h2>
                        <button
                            onClick={() => setIsOpenOutput(!isOpenOutput)}
                            style={{
                                position: 'absolute',
                                right: '10px',
                                top: '10px',
                                padding: '5px 10px',
                                backgroundColor: '#ffffff',
                                color: '#007bff',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                marginBottom: '10px',
                                fontSize: '15px'
                            }}
                        >
                            {isOpenOutput ? '-' : '+'}
                        </button>
                    </div>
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
                                        <h3 style={{ position: "absolute", top: "40px", left: "8px" }}>Light</h3>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Collapse>
                </div>
            </Menu>
            <div className="hintbar" >
                <h4>{hintText}</h4>
            </div>
            <div id="workspace" style={{width: "100vw", height: "91.9vh", position: "relative"}}>
                <svg
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: "100%",
                        height: "100%",
                        pointerEvents: "none", // clicks pass through to whatever is underneath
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
                        lit={SHOWS_STATE.includes(component.type) && outputOf(component)}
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
