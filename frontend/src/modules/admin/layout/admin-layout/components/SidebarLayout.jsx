import React from "react";
import Sidebar from "./SideBar";

function SidebarLayout({ collapsed, handleCollapsedChange, children }) {
  return (
    <div className="d-flex admin-layout-container">
      <div className="admin-sidebar-box pe-5">
        <Sidebar
        collapsed={collapsed}
        handleCollapsedChange={handleCollapsedChange}
      />
      </div>
      <div className="w-100 admin-content-box py-4">{children}</div>
    </div>
  );
}

export default SidebarLayout;
