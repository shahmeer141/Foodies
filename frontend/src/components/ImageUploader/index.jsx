import React from "react";
import { first, isFunction } from "lodash";
import { CardImage, PencilSquare } from "react-bootstrap-icons";
import ImagePreview from "./ImagePreview";
import "./style.css";
import { NoImage } from "@/assets/images";

const allowedExtensions = ["jpg", "jpeg", "png"];

export default function FileInput({
  isUploadButton = false,
  isRoundPreview = false,
  isSquarePreview = false,
  isUpload = true,
  onFileReady,
  src,
}) {
  const inputFileRef = React.useRef();
  const [file, setFile] = React.useState(src ? src : NoImage);
  const [progress, setProgress] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState(false);
  const [imageName, setImageName] = React.useState("");

  const onFileChangeCapture = (e) => {
    try {
      if (errorMessage) setErrorMessage("");
      const file = first(e.target.files);
      const fileExtension = file?.name.split(".").pop().toLowerCase();

      if (!allowedExtensions.includes(fileExtension)) {
        setErrorMessage(
          "Only allowed extensions: " + allowedExtensions.join(","),
        );
        return;
      }

      setProgress(0);
      setIsLoading(true);
      const response = e.target.files[0]
      setIsLoading(false);
      setImageName(e.target.files[0].name);
      if (isFunction(onFileReady)) onFileReady(response);
    } catch (e) {
      setErrorMessage("Server error: " + e?.message);
      console.error(e);
    }
  };

  React.useEffect(() => {
    if (src) setFile(src);
  }, [src]);

  const onBtnClick = () => {
    
      if (!isUpload) return;
      inputFileRef.current.click();
    
  };

  return (
    <div
      className={!isSquarePreview ? "global-image-uploader-wrapper" : ""}
      onClick={onBtnClick}
    >
      {isRoundPreview && (
        <div className="edit-icon-container">
          <PencilSquare className="text-white edit-icon" />
        </div>
      )}
     
        <input
          ref={inputFileRef}
          type="file"
          className="d-none"
          accept="image/*"
          onChange={onFileChangeCapture}
        />
    
      {isUploadButton && (
        <div className="upload-image">
          <CardImage className="me-2" />
          {imageName ? imageName : "Upload Your Image"}
          {isLoading && <span className="text-primary ms-4">{progress} %</span>}
        </div>
      )}
      {(isRoundPreview || isSquarePreview) && (
        <ImagePreview
          src={file ?? src}
          isLoading={isLoading}
          progress={progress}
          isSquare={isSquarePreview}
          isRound={isRoundPreview}
          onChange={onFileChangeCapture}
          onClick={onBtnClick}
        />
      )}
    </div>
  );
}
