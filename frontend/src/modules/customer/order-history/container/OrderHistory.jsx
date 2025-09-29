import React, { useEffect } from "react";
import Header from "../components/Header";
import { Col, Container, Row, Spinner } from "react-bootstrap";
import HistoryCard from "../components/HistoryCard";
import "../styles/style.css";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PaymentAPI } from "@/axiosConfig";
function OrderHistory() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const createQueryString = (name, value) => {
    const params = new URLSearchParams(searchParams);
    params.set(name, value);

    return params.toString();
  };

  const [data, setData] = React.useState(null);
  const [date, setDate] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [trigger, setTrigger] = React.useState(false);

  const getOrders = async (date) => {
    setIsLoading(true);
    const response = await PaymentAPI.getOrderHistory(date);
    if (response?.code == 200) {
      setData(response?.data?.orders || []);
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  };

  const onDataChange = (date) => {
    router.push(pathname + "?" + createQueryString("date", date));
    setDate(date);
    getOrders(date);
  };
  useEffect(() => {
    setIsLoading(true);
    getOrders(date);
  }, [trigger]);
  return (
    <Container>
      <Row className="mx-0 d-flex flex-column">
        <Col className="mt-5">
          <Header onDataChange={(date) => onDataChange(date)} />
        </Col>
        <Col className="mt-4 history-cards-container">
          {isLoading ? (
            <div className="d-flex justify-content-center mt-5">
              <Spinner size="lg" variant="primary" className="mx-auto mt-5" />
            </div>
          ) : (
            <>
              {data?.length > 0 ? (
                <div className="cards-container mt-4">
                  {data.map((order, i) => (
                    <HistoryCard key={i} data={order} refetch={()=>setTrigger(pre=> !pre)} />
                  ))}
                </div>
              ) : (
                <div className="d-flex justify-content-center mt-5">
                  <span className="not-found">
                    <i>No Order Found</i>
                  </span>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default OrderHistory;
