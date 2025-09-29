import React from "react";
import BannerInfo from "../components/BannerInfo";
 import DetailLayout from "../components/DetailLayout";
import "../styles/style.css";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "react-bootstrap";
import { GeneralAPI } from "@/axiosConfig";


function RestaurantDetail() {
  const params = useParams();
  const restaurant_id = params?.restaurant_id;

  
  const { data, isLoading } = useQuery({
    refetchOnWindowFocus: false,
    queryKey: ["restaurant-detail"],
    queryFn: async() => await GeneralAPI.handleGetAllRestaurantById(restaurant_id),
    enabled: !!restaurant_id,
  });


  return (
    <>
      {isLoading ? (
        <div className="res-detail-loading-container mx-auto d-flex justify-content-center align-items-center">
          <Spinner size={"lg"} variant="primary" />
        </div>
      ) : (
        <>
          <BannerInfo data={data.items} />
           <DetailLayout data={data.items} /> 
        </>
      )}
    </>
  );
}

export default RestaurantDetail;
