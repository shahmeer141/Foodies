import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  BagFill,
  PencilSquare,
  BoxArrowUpRight,
} from "react-bootstrap-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "../styles/style.css";

function SideBar() {
  const pathname = usePathname();

  const links = [
    {
      title: "My Orders",
      link: "/customer/orders",
      icon: <BagFill className="mb-2" />,
    },
    {
      title: "Edit Profile",
      link: "/customer/my-profile",
      icon: <PencilSquare className="mb-2" />,
    },
    {
      title: "Update Password",
      link: "/customer/update-password",
      icon: <BoxArrowUpRight className="mb-2" />,
    },
  ];

  return (
    <>
      <Row className="sidebar-main mt-4 justify-content-end">
        {links.map((link, index) => {
          return (
            <Link
              key={index}
              href={link.link}
              className={`links sidebar-section ${
                pathname.includes(link.link) && "active"
              }`}
            >
              <Col xl={10} xs={12} className="payment-text">
                <Row className="mt-3 d-flex flex-row align-items-center">
                  <Col xs={1}>{link.icon}</Col>
                  <Col xs={10} className="text-start ms-2">
                    <span className="font-montserrat sidebar-text">
                      {link.title}
                    </span>
                  </Col>
                </Row>
              </Col>
            </Link>
          );
        })}
      </Row>
    </>
  );
}

export default SideBar;
