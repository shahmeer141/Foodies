import React, { memo } from "react";
import Image from "next/image";
import { NoDataFound } from "@/assets/images";

const EmptyData = ({ header, description }) => {
  return (
    <div className="d-flex py-2 bg-white justify-content-center flex-row flex-row-reverse flex-column">
      <div className="text-center max-w-xs">
        <Image
          className="m-auto"
          width={200}
          height={140}
          src={NoDataFound}
          alt={"No Data Found"}
        />
        <p className="text-darkBlack font-medium mt-2 text-lg font-montserrat">
          {header}
        </p>
        <p className="text-lighterGray text-sm font-montserrat">
          {description}
        </p>
      </div>
    </div>
  );
};
export default memo(EmptyData, MemoEmptyData);
function MemoEmptyData(prevProps, nextProps) {
  return (
    prevProps.header === nextProps.header &&
    prevProps.description === nextProps.description
  );
}
