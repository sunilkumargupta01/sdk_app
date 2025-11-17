import React, { useState } from "react";
import "./FileOperation.css";
import { toast } from "react-toastify";

const FileOperation = () => {
  const [file, setFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);

  // Handle file selection
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
    setExtractedData(null); // Reset extracted data when a new file is selected
    console.log("Selected file:", selectedFile);
  };

  // Handle data extraction (mocked)
  const handleExtractData = () => {
    if (!file) {
      toast.error("Please upload a file first!");
      return;
    }

    // Mock extraction logic (replace with your AI logic)
    const mockData = {
      filename: file.name,
      size: `${file.size} bytes`,
      extractedAt: new Date().toLocaleString(),
      content: "This is a mock extracted data based on your file.",
    };

    setExtractedData(mockData);
  };

  return (
    <div className="file-operation">
      <div className="file-operation-heading">
        <h2>File Operations</h2>
        <p>Upload files and extract structured data with AI</p>
      </div>

      <div className="file-top-div">
        {/* Upload Section */}
        <div className="file-top-div-list file-top-div-1">
          <div className="file-div-list-heading">
            <h4>Upload File</h4>
          </div>
          <div className="input-div">
            <input type="file" id="file" hidden onChange={handleFileChange} />
            <label htmlFor="file">
              {file ? file.name : "Click to select file"}
            </label>
          </div>
        </div>

        {/* Extract Section */}
        <div className="file-top-div-list file-top-div-2">
          <div className="file-div-list-heading">
            <h4>Extract Data</h4>
          </div>
          <div className="small-div">
            <p>
              Upload a file first, then extract structured data using AI based
              on the Task entity schema.
            </p>
          </div>
          <button onClick={handleExtractData}>Extract Task Data</button>
          <div className="big-div">
            {extractedData ? (
              <pre>{JSON.stringify(extractedData, null, 2)}</pre>
            ) : (
              <p>Extracted data will appear here</p>
            )}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="file-bottom-div">
        <p className="paragraph">How It Works</p>
        <ol className="process">
          <li className="process-list">
            <p className="paragraph1">Upload</p>
            <p className="paragraph2">
              Select and upload your file to secure storage
            </p>
          </li>
          <li className="process-list">
            <p className="paragraph1">Extract</p>
            <p className="paragraph2">
              AI analyzes the file and extracts structured data
            </p>
          </li>
          <li className="process-list">
            <p className="paragraph1">Use</p>
            <p className="paragraph2">
              Use the extracted data in your application
            </p>
          </li>
        </ol>
      </div>
    </div>
  );
};

export default FileOperation;
