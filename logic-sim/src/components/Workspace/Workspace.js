import React from 'react';
import './Workspace.css';

export default function Workspace() {
let lastPosX = 0;
let lastPosY = 0;
let x = 0;
let y = 0;
let initialX = 0;
let initialY = 0;

    function startDrag(e) {
        const el = document.querySelector('.workspace');
        el?.addEventListener("mousemove", move);
        el?.addEventListener("mouseup", stop);
        initialX = e.clientX;
        initialY = e.clientY;
        function move(e) {
            x = e.clientX - initialX;
            y = e.clientY - initialY;
            el.style.backgroundPositionX = x + lastPosX + "px";
            el.style.backgroundPositionY = y + lastPosY + "px";
        }
        function stop() {
            lastPosX += x;
            lastPosY += y;
            el?.removeEventListener("mousemove", move);
            el?.removeEventListener("mouseup", stop);
        }
    }
    return (
        <div className="workspace" >
            <canvas id="workspace" width="1600" height="680" onMouseDown={(e) => startDrag(e)}>

            </canvas>
        </div>
    )
}