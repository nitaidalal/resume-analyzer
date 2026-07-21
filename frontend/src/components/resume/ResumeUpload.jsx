import { useRef, useState } from "react";
import { FaCloudUploadAlt, FaFilePdf, FaTrash } from "react-icons/fa";

import Button from "../ui/Button";
import Card from "../ui/Card";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ResumeUpload = ({onAnalyze}) => {
  const inputRef = useRef(null);

  const [resume, setResume] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const validateFile = (file) => {
    if (!file) return;

    if (file.type !== "application/pdf") { 
      alert("Only PDF files are allowed.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert("Maximum file size is 5MB.");
      return;
    }

    setResume(file);
  };

  const handleFileChange = (e) => {
    validateFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    setIsDragging(false);

    validateFile(e.dataTransfer.files[0]);
  };

  const handleAnalyze = () => {
    if (!resume) return;

    onAnalyze(resume);
  };


  return (
    <Card className="max-w-3xl mx-auto p-8">
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
        className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300

        ${
          isDragging
            ? "border-indigo-600 bg-indigo-50"
            : "border-gray-300 hover:border-indigo-500 hover:bg-gray-50"
        }
        `}
      >
        <FaCloudUploadAlt className="mx-auto text-6xl text-indigo-600 mb-5" />

        <h2 className="text-2xl font-bold">Upload Resume</h2>

        <p className="text-gray-500 mt-3">Drag & Drop your PDF here</p>

        <p className="my-3 text-gray-400">OR</p>

        <Button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current.click();
          }}
        >
          Browse Files
        </Button>

        <p className="text-sm text-gray-400 mt-5">PDF only • Maximum 5 MB</p>
      </div>

      {resume && (
        <div className="mt-8 border rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FaFilePdf className="text-red-600 text-2xl" />

            <div>
              <h3 className="font-medium">{resume.name}</h3>

              <p className="text-sm text-gray-500">
                {(resume.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          <button
            onClick={() => setResume(null)}
            className="text-red-500 hover:text-red-700 cursor-pointer"
          >
            <FaTrash size={20} />
          </button>
        </div>
      )}

      <div className="mt-8">
        <Button disabled={!resume} onClick={handleAnalyze} className="w-full">
          Analyze Resume
        </Button>
      </div>
    </Card>
  );
};

export default ResumeUpload;
