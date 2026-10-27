import React from 'react';
import { slide as Menu } from 'react-burger-menu';
import './Sidebar.css';
import { SidebarGateCategory, SidebarInputCategory, SidebarOutputCategory } from './SidebarCategories';



 
const Sidebar = () => {
  return (
    <Menu
        // Basic positioning
        right={false}           // Show from right instead of left
        width={360}             // Width of the sidebar
        isOpen={true}          // Control open state programmatically

        // Behavior
        noOverlay={true}       // Disable overlay
        disableCloseOnEsc={true} // Disable closing with ESC key
        disableAutoFocus={false} // Disable auto-focus when opened

        // Animation
        customCrossIcon={false} // Custom cross icon
        customBurgerIcon={false} // Custom burger icon
    >
        <SidebarGateCategory />
        <SidebarInputCategory />
        <SidebarOutputCategory />
    </Menu>
  );
};
 
export default Sidebar;