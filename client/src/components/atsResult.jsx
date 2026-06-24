import React, { useEffect, useState } from 'react';
import { X, AlertTriangle, Lightbulb, CheckCircle } from 'lucide-react';

const ATSResult = ({ result, onClose }) => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimated(true), 100);
  }, []);

  if (!result) return null;

  const { score, missingSections, suggestions } = result;

  const scoreColor =
    score >= 80 ? '#22c55e' :
    score >= 50 ? '#f59e0b' :
    '#ef4444';

  const scoreLabel =
    score >= 80 ? 'Great Match!' :
    score >= 50 ? 'Needs Work' :
    'Poor Match';

  const scoreBg =
    score >= 80 ? 'bg-green-50 border-green-200' :
    score >= 50 ? 'bg-amber-50 border-amber-200' :
    'bg-red-50 border-red-200';

  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (animated ? score / 100 : 0) * circumference;

  return (
    <div className="space-y-5 animate-fade-in">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-800 tracking-tight">ATS Analysis</h2>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all"
        >
          <X className="size-4" />
        </button>
      </div>

      {/* Score Ring */}
      <div className={`flex items-center gap-5 p-4 rounded-xl border ${scoreBg}`}>
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle
              cx="50" cy="50" r="40" fill="none"
              stroke={scoreColor}
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold" style={{ color: scoreColor }}>{score}</span>
            <span className="text-gray-400 text-xs">/ 100</span>
          </div>
        </div>
        <div>
          <p className="text-lg font-semibold" style={{ color: scoreColor }}>{scoreLabel}</p>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            {score >= 80
              ? 'Your resume is well-optimized for ATS systems.'
              : score >= 50
              ? 'A few improvements can significantly boost your score.'
              : 'Your resume needs significant improvements for ATS.'}
          </p>
        </div>
      </div>

      {/* Missing Sections */}
      {missingSections?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <AlertTriangle className="size-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-gray-700">Missing Sections</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingSections.map((section, i) => (
              <span
                key={i}
                className="bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-full text-xs font-medium"
              >
                {section}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestions?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <Lightbulb className="size-4 text-blue-500" />
            <h3 className="text-sm font-semibold text-gray-700">Suggestions</h3>
          </div>
          <ul className="space-y-2">
            {suggestions.map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-xs text-gray-700 leading-relaxed"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <CheckCircle className="size-3.5 text-blue-400 mt-0.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ATSResult;