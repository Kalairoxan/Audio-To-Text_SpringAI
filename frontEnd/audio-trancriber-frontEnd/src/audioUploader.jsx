import App from "./App.jsx";
import {useState} from "react";
import axios from 'axios';

const audioUploader = () => {
    const [file, setFile] = useState(null);
    const [transcription, setTranscription] = useState("");

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

    const handleUpload = async () =>{
        const fromData = new FormData();
        fromData.append('file',file)

        try {
           const response = await axios.post('http://localhost:8080/api/transcribe/audio', fromData,{
               headers: {'Content-Type': 'multipart/form-data'}
           });
           setTranscription(response.data);
        }catch (error){
            console.error("Error parsing file", error);
        }
    }
    return (
        <div className="container">
            <h1>Audio to Text Transcriber</h1>
            <div className="file-input">
                <input type="file" accept="audio/*" onChange={handleFileChange} />
                <button className="upload-button" onClick={handleUpload}>Upload and Transcribe</button>
            </div>

            <div className="transcription-result">
                <h2>Transcription Result</h2>
                <p>{transcription}</p>
            </div>
        </div>
    );
}

export default audioUploader;