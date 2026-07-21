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
import EmptyState from "./EmptyState";

const priorityColor = {
  High: "red",
  Medium: "amber",
  Low: "green",
};

const priorityBorderColor = {
  High: "border-red-500",
  Medium: "border-amber-500",
  Low: "border-green-500",
}

const bgColor = {
  High: "bg-red-50",
  Medium: "bg-amber-50",
  Low: "bg-green-50",
}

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
        {analysis.strengths && analysis.strengths.length > 0 ? (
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
        ) : (
          <EmptyState message="No strengths identified." />
        )}

        {analysis.weaknesses && analysis.weaknesses.length > 0 ? (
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
        ) : (
          <EmptyState message="No weaknesses identified." />
        )}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {analysis.missingSkills && analysis.missingSkills.length > 0 ? (
          <AnalysisCard title="Missing Skills" icon={<FaClipboardList />}>
            <div className="space-y-4">
              {analysis.missingSkills.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-xl ${bgColor[item.importance]} border ${priorityBorderColor[item.importance]} p-4`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{item.skill}</h3>

                    <Badge color={priorityColor[item.importance]}>
                      {item.importance}
                    </Badge>
                  </div>

                  <p className="mt-2 text-slate-600">{item.reason}</p>
                </div>
              ))}
            </div>
          </AnalysisCard>
        ) : (
          <EmptyState message="No missing skills identified." />
        )}

        {analysis.writingSuggestions &&
        analysis.writingSuggestions.length > 0 ? (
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
        ) : (
          <EmptyState message="No writing suggestions available." />
        )}
      </div>

      <div className="mt-8">
        {analysis.projectFeedback && analysis.projectFeedback.length > 0 ? (
          <ProjectFeedback projects={analysis.projectFeedback} />
        ) : (
          <EmptyState message="No project feedback available." />
        )}
      </div>

      <div className="mt-8">
        {analysis.actionPlan && analysis.actionPlan.length > 0 ? (
          <AnalysisCard title="Action Plan" icon={<FaRocket />}>
            <div className="space-y-4">
              {analysis.actionPlan.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-xl ${bgColor[item.priority]}  border border-slate-200 p-4`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{item.action}</h3>

                    <Badge color={priorityColor[item.priority]}>
                      {item.priority}
                    </Badge>
                  </div>

                  <p className="mt-2 text-slate-600">{item.reason}</p>
                </div>
              ))}
            </div>
          </AnalysisCard>
        ) : (
          <EmptyState message="No action plan available." />
        )}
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
