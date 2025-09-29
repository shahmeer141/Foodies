import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Cash,
  HouseDoor,
  PersonFill,
  Shop,
  TagsFill,
  Basket
} from "react-bootstrap-icons";
import { Menu, MenuItem, Sidebar, } from "react-pro-sidebar";

const SideBar = ({ collapsed }) => {
  const pathname = usePathname();

  const sidebarData = [
    {
      title: "Dashboard",
      icon: <HouseDoor />,
      link: "/admin/dashboard",
    },
    {
      title: "Customer Monitoring",
      icon: <PersonFill />,
      link: "/admin/customer-monitor",
    },
    {
      title: "Restaurant Monitoring",
      icon: <Shop />,
      link: "/admin/restaurant-monitor",
    },
    {
      title: "Category Management",
      icon: <Basket />,
      link: "/admin/category-list",
    },
    {
      title: "Orders History",
      icon: <TagsFill />,
      link: "/admin/orders",
    },
    {
      title: "Payment History",
      icon: <Cash />,
      link: "/admin/payment-history",
    },

  ];

  return (
    <Sidebar collapsed={collapsed} className="sidebar ms-3 my-3">
      <Menu iconShape="circle" className="menu-container">
        {sidebarData.map((item, i) => {
          return <>
            <MenuItem
              key={i}
              icon={item.icon}
              component={<Link href={item.link} />}
              className="menulink"
            >
              {item.title}
            </MenuItem>
          </>
        })}
      </Menu>
    </Sidebar>
  );
};

export default SideBar;
