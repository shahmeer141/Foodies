import React, { useEffect, useState } from "react";
import "../styles/style.css";
import { Col, Row } from "react-bootstrap";
import { PersonFill, Shop, Cash,Basket,TagsFill } from "react-bootstrap-icons";
import { AdminAPI } from "@/axiosConfig";

function DashBoardCard() {
  const [users, setUser] = useState([])
  const data = [
    {
      total: users.totalcustomers,
      icon: <PersonFill className="card-icon" />,
      totalName: "Total Customers",
    },
    {
      total: users.totalcategories,
      icon: <Basket className="card-icon" />,
      totalName: "Total Food Categories",
    },
    {
      total: users.totalrestaurants,
      icon: <Shop className="card-icon" />,
      totalName: "Total Restaurant",
   
    },
    {
      total: users.totalorders,
      icon: <TagsFill className="card-icon" />,
      totalName: "Orders History",
      
    },
    {
      total: users.totalpayments,
      icon: <Cash className="card-icon" />,
      totalName: "Payments History",
     
    },
  ];

  const fetchAllUsers = async () => {
    try {
      const response = await AdminAPI.handleAllUser()
      setUser(response.data)
    } catch (error) {
      console.log("failde to fetch all users:", error)
    }
  }
  useEffect(() => {
    fetchAllUsers()
  }, [])

  return (
    <Row className="me-3">
      {data.map((item, index) => {
        return (
          <Col lg={4} md={6} key={index}>
            <Col className="mx-1">
              <Row className="bg-white mt-4">
                <Col xs={10} className="pt-3">
                  <p className="card-title">{item.total} </p>
                </Col>
                <Col xs={1} className="pt-2">
                  {item.icon}
                </Col>
                <Col className=" mb-4 ">
                  <p className="card-text">{item.totalName}</p>
                </Col>         
              </Row>
            </Col>
          </Col>
        );
      })}
    </Row>
  );
}

export default DashBoardCard;
