import { useState } from "react";

import ResumeUpload from "../components/resume/ResumeUpload";
import ResumeAnalysis from "../components/resume/ResumeAnalysis";
import InvalidDocument from "../components/resume/InvalidDocument";

import Loader from "../components/ui/Loader";

import { analyzeResume } from "../services/resume.service";

const ResumeAnalyzer = () => {
  const [analysis, setAnalysis] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleAnalyzeResume = async (file) => {
    try {
      setLoading(true);

      const response = await analyzeResume(file);

      setAnalysis(response.analysis);
    } catch (err) {
      console.log(err);

      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-5xl px-5">
        <h1 className="text-5xl font-bold text-center">ResumeLens AI</h1>

        <p className="text-center mt-3 text-slate-600">
          Analyze your resume through the eyes of an AI recruiter.
        </p>

        <div className="mt-10">
          <ResumeUpload onAnalyze={handleAnalyzeResume} />
        </div>

        {loading && <Loader />}

        {!loading &&
          analysis &&
          (analysis.document.type === "resume" ? (
            <ResumeAnalysis analysis={analysis} />
          ) : (
            <InvalidDocument analysis={analysis} />
          ))}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
