import axios from "axios";
import { useState } from "react";

const CLOUD_NAME = "dgdtw2vlj";
const UPLOAD_PRESET = "re_upload"; 

export default function Ex5() {
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [thumbUrl, setThumbUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleChangeFile = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setError("");
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  const handleUpload = async (): Promise<void> => {
    if (!file) {
      alert("Vui lòng chọn file");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET); 
    try {
      setIsUploading(true);
      setError("");

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData
      );
      if (res.status === 200) {
        const { secure_url, public_id, format } = res.data;
        setOriginalUrl(secure_url);
        const thumb = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/c_fill,w_200,h_200,q_auto,f_auto,g_auto/${public_id}.${format}`;
        setThumbUrl(thumb);
      }
    } catch (err: any) {
      console.error("Upload error:", err);
      setError("Tải lên thất bại. Kiểm tra preset/Cloud Name hoặc định dạng file.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      {isUploading && <div className="loader">Đang tải...</div>}

      <h2>Ảnh vừa upload</h2>
      {thumbUrl && (
        <img
          src={thumbUrl}
          width={200}
          height={200}
          alt="thumbnail"
          style={{ display: "block", borderRadius: 8, cursor: "zoom-in", marginBottom: 8 }}
          onClick={() => originalUrl && window.open(originalUrl, "_blank")}
          loading="lazy"
        />
      )}


      {originalUrl && (
        <a href={originalUrl} target="_blank" rel="noreferrer">
          Mở ảnh gốc
        </a>
      )}

      <div style={{ marginTop: 12 }}>
        <input type="file" accept="image/*" onChange={handleChangeFile} />
      </div>

      <button
        onClick={handleUpload}
        disabled={isUploading || !file}
        style={{ marginTop: 8 }}
      >
        {isUploading ? "Uploading..." : "Upload"}
      </button>

      {error && <p style={{ color: "crimson", marginTop: 8 }}>{error}</p>}
    </div>
  );
}
