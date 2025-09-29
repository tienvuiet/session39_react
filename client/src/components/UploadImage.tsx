import axios from "axios";
import { useRef, useState } from "react";
import "cropperjs/dist/cropper.css";
import { Cropper } from "react-cropper";
import type { ReactCropperElement } from "react-cropper";

export default function UploadImage() {
  const cropperRef = useRef<ReactCropperElement>(null);
  const [image, setImage] = useState<string>("");
  const [url, setUrl] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const getCropData = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const preview = cropper.getCroppedCanvas().toDataURL();
      setUrl(preview);
    }
  };

  const saveImage = async () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    const canvas = cropper.getCroppedCanvas();
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const formData = new FormData();
      formData.append("file", blob);
      formData.append("upload_preset", "uploadImage");
      formData.append("cloud_name", "dgdtw2vlj");

      try {
        const response = await axios.post(
          `https://api.cloudinary.com/v1_1/dgdtw2vlj/image/upload`,
          formData
        );
        console.log("response", response);
        setUrl(response.data.secure_url);
      } catch (error) {
        console.error("Error: ", error);
      }
    }, "image/jpeg");
  };

  return (
    <div>
      <h2>Upload ảnh lên Cloudinary</h2>

      <input type="file" accept="image/*" onChange={handleChange} />

      {image && (
        <Cropper
          src={image}
          style={{ height: 400, width: "100%" }}
          initialAspectRatio={16 / 9}
          guides={true}
          ref={cropperRef}
          viewMode={1}
          dragMode="move"
          cropBoxResizable={true}
        />
      )}

      <div style={{ marginTop: 16 }}>
        <button onClick={getCropData}>Xem ảnh crop</button>
        <button onClick={saveImage}>Lưu lên Cloudinary</button>
      </div>

      {url && (
        <>
          <h3>Ảnh sau khi crop / upload:</h3>
          <img src={url} alt="result" width={300} height={300} />
        </>
      )}
    </div>
  );
}