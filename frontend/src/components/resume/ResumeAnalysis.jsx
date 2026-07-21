import { FaFileAlt, FaRobot, FaUserCheck } from "react-icons/fa";

import AnalysisCard from "./AnalysisCard";
import Badge from "../ui/Badge";
import ProgressBar from "../ui/ProgressBar";

import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaClipboardList,
  FaPenNib,
  FaRocket,
  FaCommentDots,
} from "react-icons/fa";

import ProjectFeedback from "./ProjectFeedback";

const ResumeAnalysis = ({ analysis }) => {
  return (
    <div className="mt-10 space-y-8">
      {/* Score Cards */}

      <div className="grid gap-6 md:grid-cols-2">
        {/* ATS */}

        <AnalysisCard title="ATS Score" icon={<FaRobot />}>
          <h2 className="text-5xl font-bold">{analysis.ats.score}%</h2>

          <ProgressBar value={analysis.ats.score} />

          <div className="mt-4">
            <Badge color="green">{analysis.ats.rating}</Badge>
          </div>

          <p className="mt-5 text-slate-600">{analysis.ats.reason}</p>
        </AnalysisCard>

        {/* Interview */}

        <AnalysisCard title="Interview Readiness" icon={<FaUserCheck />}>
          <h2 className="text-5xl font-bold">
            {analysis.interviewReadiness.score}%
          </h2>

          <ProgressBar value={analysis.interviewReadiness.score} />

          <p className="mt-5 text-slate-600">
            {analysis.interviewReadiness.reason}
          </p>
        </AnalysisCard>
      </div>

      {/* Summary */}

      <AnalysisCard title="Professional Summary" icon={<FaFileAlt />}>
        <p className="leading-8 text-slate-700">{analysis.summary}</p>
      </AnalysisCard>
      <div className="grid gap-6 md:grid-cols-2">
        <AnalysisCard title="Strengths" icon={<FaCheckCircle />}>
          <div className="space-y-4">
            {analysis.strengths.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 p-4"
              >
                <h3 className="font-semibold">{item.title}</h3>

                <p className="mt-2 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </AnalysisCard>

        <AnalysisCard title="Weaknesses" icon={<FaExclamationTriangle />}>
          <div className="space-y-4">
            {analysis.weaknesses.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 p-4"
              >
                <h3 className="font-semibold">{item.title}</h3>

                <p className="mt-2 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </AnalysisCard>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <AnalysisCard title="Missing Skills" icon={<FaClipboardList />}>
          <div className="space-y-4">
            {analysis.missingSkills.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{item.skill}</h3>

                  <Badge color="red">{item.importance}</Badge>
                </div>

                <p className="mt-2 text-slate-600">{item.reason}</p>
              </div>
            ))}
          </div>
        </AnalysisCard>

        <AnalysisCard title="Writing Suggestions" icon={<FaPenNib />}>
          <div className="space-y-4">
            {analysis.writingSuggestions.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 p-4"
              >
                <h3 className="font-semibold">{item.section}</h3>

                <p className="mt-2">
                  <strong>Issue:</strong> {item.issue}
                </p>

                <p className="mt-2 text-slate-600">
                  <strong>Suggestion:</strong> {item.suggestion}
                </p>
              </div>
            ))}
          </div>
        </AnalysisCard>
      </div>

      <div className="mt-8">
        <ProjectFeedback projects={analysis.projectFeedback} />
      </div>

      <div className="mt-8">
        <AnalysisCard title="Action Plan" icon={<FaRocket />}>
          <div className="space-y-4">
            {analysis.actionPlan.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{item.action}</h3>

                  <Badge color="indigo">{item.priority}</Badge>
                </div>

                <p className="mt-2 text-slate-600">{item.reason}</p>
              </div>
            ))}
          </div>
        </AnalysisCard>
      </div>

      <AnalysisCard
        className="mt-8"
        title="Overall Feedback"
        icon={<FaCommentDots />}
      >
        <p className="leading-8 text-slate-700">{analysis.overallFeedback}</p>
      </AnalysisCard>
    </div>
  );
};

export default ResumeAnalysis;
