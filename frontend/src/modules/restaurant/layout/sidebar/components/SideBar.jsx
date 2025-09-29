import React, { useContext } from "react";
import { Col, Row } from "react-bootstrap";
import "../styles/style.css";
import {
  BurgerOrange,
  CashImage,
  MenuOrange,
  RestaurantIcon,
} from "@/assets/images";
import Image from "next/image";
import { Box, Boxes, Grid1x2, Front } from "react-bootstrap-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MenuItem, Sidebar, SubMenu } from "react-pro-sidebar";
import UserContext from "@/contexts/UserContext";
import FileInput from "@/components/ImageUploader";
import { AuthAPI } from "@/axiosConfig";

function SideBar() {

  const { userData, setUserFlag } = useContext(UserContext);
  const pathname = usePathname();
  

  const updateImage = async (e) => {
    if (e) {
      let data = {
        profile_image: e,
      };
      try {
        const response = await AuthAPI.handleUpdateProfileApi(data)
        if(response && response.code == 200){
          setUserFlag((pre)=> !pre)
        }
      } catch (error) {
        console.log(error)
      }
    }
  };

  const links = [
    {
      title: "My Profile",
      link: "/restaurant/my-profile",
      image: RestaurantIcon,
    },

    {
      title: (
        <>
          <Image src={BurgerOrange} className="icon-image" alt="burger" />
          <span className="sidebar-link-text ps-2">Food Managemen</span>
        </>
      ),
      children: [
        {
          title: "Menus",
          link: "/restaurant/food/menus",
          icon: <Box className="icon-image-icon me-2" />,
        },
        {
          title: "Ingredients",
          link: "/restaurant/food/ingredients",
          icon: <Boxes className="icon-image-icon me-2" />,
        },
        {
          title: "Ingredient Categories",
          link: "/restaurant/food/ingredient-category",
          icon: <Grid1x2 className="icon-image-icon me-2" />,
        },
        {
          title: "Size",
          link: "/restaurant/food/size",
          icon: <Front className="icon-image-icon me-2" />,
        },
      ],
    },
    {
      title: "Payments",
      link: "/restaurant/payments",
      image: CashImage,
    },
    {
      title: "Order History",
      link: "/restaurant/orders-history",
      image: MenuOrange,
    },
  ];

  return (
    <>
      <Row className="mx-0 d-flex flex-column align-items-center ">
        <Col className="avatar-container d-flex flex-column align-items-center">
          <div className="position-relative mt-5 sidebar-avatar">
            <FileInput
              isRoundPreview={true}
              src={
                userData?.avatar
                  ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${userData.avatar}`
                  : "/no-image.png" 
              }
              onFileReady={(e) => updateImage(e)}
            />
          </div>
          <span className="text-primary logo-title font-montserrat mt-4">
            {userData?.restaurant_name}
          </span>
        </Col>
        <Row className="mx-0 mt-4 d-flex flex-column restaurant-sidebar-container px-0">
          <Sidebar className="restaurant-sidebar">
            <Menu iconShape="circle" className="menu-container">
              {links.map((item, i) => {
                return item.link ? (
                  <Link
                    href={item.link}
                    key={i}
                    className={`links ${pathname.includes(item.link) && "active-side-link"
                      }`}
                  >
                    <MenuItem className="sidebar-link-text">
                      {item.image ? (
                        <Image
                          src={item?.image}
                          className="icon-image me-2"
                          alt="image"
                        />
                      ) : (
                        item.icon
                      )}
                      {item.title}
                    </MenuItem>
                  </Link>
                ) : (
                  <SubMenu
                    label={item.title}
                    key={i}
                    className="submenu-container"
                  >
                    {item.children.map((subItem) => (
                      <Link
                        href={subItem.link}
                        key={subItem.link}
                        className={`links ${pathname.includes(subItem.link) && "active-side-link"
                          }`}
                      >
                        <MenuItem className="sidebar-link-text submenu-link-text">
                          {subItem.image ? (
                            <Image
                              src={subItem?.image}
                              className="icon-image me-2"
                              alt="subItem"
                            />
                          ) : (
                            subItem.icon
                          )}
                          {subItem.title}
                        </MenuItem>
                      </Link>
                    ))}
                  </SubMenu>
                );
              })}
            </Menu>
          </Sidebar>
        </Row>
      </Row>
    </>
  );
}

export default SideBar;
