import axios from 'axios';
import { useState } from 'react'

export const FileUploader = () => {
const[file, setFile] = useState(null)
const [status, setStatus] = useState("idle")
const handleChange = (e) => {
    if(e.target.files){
        setFile(e.target.files[0])
    }
};
async function handleUpload() {
    if(!file) {
        alert("Please select a file first");
        return;
    }
    setStatus("uploading");
    const formData = new FormData();
    formData.append("file", file);
    try{
        await axios.post("/api/auth/upload", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
        setStatus("success");
    }catch (error) {
        console.error("Error uploading file:", error);
        setStatus("error");
    }
}
  return (
    <div>
    <input type="file" name='file' onChange={handleChange} />
    {
        file && (
            <div className='mb-4 text-sm'>
                <p> FileName: {file.name}</p>
                <p>FileType: {file.type}</p>
            </div>
        )
    }
    {
        file && status != "uploading" && (
            <button className='bg-blue-500 text-white px-4 py-2 rounded' onClick={handleUpload}>
                Upload
            </button>
        )
    }
    {
        status == "success" && (
            <p className='text-green-500'>File uploaded successfully!</p>
        )
    }
    {
        status == "error" && (
            <p className='text-green-500'>File upload Unsuccessfull!</p>
        )
    }
    </div>    
  )
}