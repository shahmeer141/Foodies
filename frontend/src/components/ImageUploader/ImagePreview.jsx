import React from "react";
import Input from "../InputField/Input";
import { Image as ImageIcon } from "react-bootstrap-icons";
import Image from "next/image";
import { Spinner } from "react-bootstrap";
import "./style.css";

export default function ImagePreview({
  src,
  isSquare,
  isRound,
  isLoading,
  progress,
  onChange,
}) {
  return (
    src && (
      <>
        {isRound && (
          <>
            <Image src={src} alt="avatar" fill={true} />
            {isLoading && (
              <div className="image-progress-container">
                <Spinner size="lg" className="image-progress-spinner" />
                <span className="inner-file-progress">{progress} %</span>
              </div>
            )}
          </>
        )}
        {isSquare && (
          <>
            <div className="image-input-icon">
              {src ? (
                <>
                  <Image src={src} alt="avatar" fill={true} />
                  {isLoading && (
                    <div className="image-progress-square-container">
                      <Spinner size="lg" className="image-progress-spinner" />
                      <span className="inner-file-progress">{progress} %</span>
                    </div>
                  )}
                </>
              ) : (
                <ImageIcon alt="icon" className="image-icon-menu" />
              )}
            </div>
            <div className="global-file-btn btn-lg gradient-bg cursor-hover">
              Upload Image
              <Input
                className="global-input-btn cursor-hover"
                accept="image/*"
                type="file"
                onChange={onChange}
              />
            </div>
          </>
        )}
      </>
    )
  );
}
