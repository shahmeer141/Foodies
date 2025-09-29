import React, { useState } from "react";
import Header from "../../header/container/Header";
import SidebarLayout from "../components/SidebarLayout";
import "../styles/style.css";

function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [windowWidth, setWindowWidth] = useState(null);
  const handleCollapsedChange = () => {
    setCollapsed(!collapsed);
  };

  React.useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
      if (windowWidth <= 768) {
        setCollapsed(true);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [windowWidth]);

  return (
    <div className="admin-main-layout d-flex flex-column">
      <Header handleCollapsedChange={handleCollapsedChange} />
      <SidebarLayout
        collapsed={collapsed}
        handleCollapsedChange={handleCollapsedChange}
      >
        {children}
      </SidebarLayout>
    </div>
  );
}

export default AdminLayout;
