import React from 'react';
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

export function SidebarAnd() {
    return (
        <img src={andMain} alt="" height={64} width={64}  />
    );
}

export function SidebarNand() {
   return (
       <img src={nandMain} alt="" height={64} width={76} />
   );
}

export function SidebarOr() {
    return (
        <img src={orMain} alt="" height={64} width={64} />
    );
}

export function SidebarNor() {
    return (
        <img src={norMain} alt="" height={64} width={76} />
    );
}

export function SidebarBuffer() {
    return (
        <img src={bufferMain} alt="" height={64} width={64} />
    );
}

export function SidebarNot() {
    return (
        <img src={notMain} alt="" height={64} width={76} />
    );
}

export function SidebarXor() {
    return (
        <img src={xorMain} alt="" height={64} width={76} />
    );
}

export function SidebarXnor() {
    return (
        <img src={xnorMain} alt="" height={64} width={88} />
    );
}

export function SidebarSwitch() {
    return (
        <img src={switchoff} alt="" height={64} width={80} />
    );
}

export function SidebarButton() {
    return (
        <img src={buttonoff} alt="" height={64} width={64} />
    );
}

export function SidebarLow() {
    return (
        <img src={lowsignal} alt="" height={64} width={64} />
    );
}

export function SidebarHigh() {
    return (
        <img src={highsignal} alt="" height={64} width={64} />
    );
}

export function SidebarLight() {
    return (
        <img src={lightbulboff} alt="" height={64} width={64} />
    );
}

