import React, { useState } from "react";
import axios from "axios";
import Resizer from "react-image-file-resizer";

export default function Ex4() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  const resizeFile = (file: File): Promise<Blob> =>
    new Promise((resolve) => {
      Resizer.imageFileResizer(
        file,
        800, 
        800, 
        "JPEG", 
        10, 
        0, 
        (uri) => {
          resolve(uri as Blob);
        },
        "blob" 
      );
    });

  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn ảnh.");
      return;
    }

    try {
      setIsUploading(true);
      const compressedImage = await resizeFile(file);
      const formData = new FormData();
      formData.append("file", compressedImage);
      formData.append("upload_preset", "re_upload"); 
      formData.append("cloud_name", "dgdtw2vlj"); 
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dgdtw2vlj/image/upload",
        formData
      );

      if (response.status === 200) {
        setImageUrl(response.data.secure_url);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <h2>Tải ảnh đã nén lên Cloudinary</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={isUploading}>
        {isUploading ? "Đang tải..." : "Upload ảnh"}
      </button>
      {imageUrl && (
        <div>
          <p>Ảnh sau khi upload:</p>
          <img src={imageUrl} alt="Uploaded" width={300} />
        </div>
      )}
    </div>
  );
}
