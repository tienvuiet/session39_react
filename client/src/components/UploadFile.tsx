import axios from "axios"
import { useState } from "react"


export default function UploadFile() {
    const [file, setFile] = useState<null>(null)
    const [imageUrl, setImageUrl] = useState<string>("")
    const [isUploading, setIsUploading] = useState<boolean>(false)
    const handleChangeFile = (event: React.ChangeEvent<HTMLInputElement>):void =>{

      setFile(event.target.files[0])
      
    }
    const handleUpload = async () =>{
        if(!file){
            alert(`Vui long chon file`);
            return ;
        }
        //lay du lieu ti nguoi dung va truyen vao form data
        const formData = new FormData()
        formData.append("file", file)
        formData.append("upload_preset","re_upload" )
        formData.append("cloud_name", "dgdtw2vlj")
        

        //goi API
        try {
            //hien thi loading 
            setIsUploading(true)
            const response = await axios.post("https://api.cloudinary.com/v1_1/dgdtw2vlj/image/upload", formData)
            if(response.status=== 200){
                setImageUrl(response.data.secure_url)
            }
            
        } catch (error) {
            console.log("Error: ", error);
            
        } finally{
            setIsUploading(false)
        }
    }
  return (
    <div>
        {
            isUploading && (<div className="loader"> Dang tai...</div>)
        }
        <h2>Anh vua upload</h2>
        <img src={imageUrl} height={200} width={200} alt="" />
      <input type="file" onChange={handleChangeFile} name="" id="" />
      <button onClick={handleUpload}>Upload</button>
    </div>
  )
}
