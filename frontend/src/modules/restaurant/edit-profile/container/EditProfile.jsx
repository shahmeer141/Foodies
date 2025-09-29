"use client";
import React, { useContext } from "react";
import EditForm from "../components/EditForm";
import UserContext from "@/contexts/UserContext";
import { useQuery } from "@tanstack/react-query";
import { AuthAPI } from "@/axiosConfig";

function EditProfile() {
  const { userData, setUserFlag } = useContext(UserContext);
  const { data, isLoading } = useQuery({
    refetchOnWindowFocus: false,
    queryKey: ["profile"],
    queryFn: () => AuthAPI.handlegetProfileDetailsApi(userData?.restaurant?.id),
    enabled: !!userData,
  });
  return (
    <>
      <EditForm data={data} loading={isLoading} setUserFlag={setUserFlag} />
      
     
    </>
  );
}

export default EditProfile;
