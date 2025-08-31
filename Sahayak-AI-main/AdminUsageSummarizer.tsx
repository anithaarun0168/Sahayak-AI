import React, { useState, useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { generateContentStream } from '../../services/geminiService.ts';
import { ADMIN_LOG_SUMMARIZER_PROMPT } from '../../constants.tsx';

const TextLoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400"></div>
        <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400" style={{animationDelay: '0.2s'}}></div>
        <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400" style={{animationDelay: '0.4s'}}></div>
        <span className="ml-2 text-gray-400">Analyzing...</span>
    </div>
);

export const AdminUsageSummarizer: React.FC = () => {
    const [logs, setLogs] = useState('');
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSummarize = async () => {
        if (!logs.trim()) {
            setError("Please paste some logs to summarize.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setSummary('');

        try {
            const prompt = ADMIN_LOG_SUMMARIZER_PROMPT.replace('{{input}}', logs);
            const stream = generateContentStream(prompt, null, null, false);
            let fullResponse = "";
            for await (const chunk of stream) {
                fullResponse += chunk;
                setSummary(fullResponse);
            }
        } catch (e: any) {
            setError(e.message || "An unexpected error occurred during analysis.");
        } finally {
            setIsLoading(false);
        }
    };

    const outputHtml = useMemo(() => {
        if (!summary) return "";
        const dirtyHtml = marked.parse(summary);
        return DOMPurify.sanitize(dirtyHtml as string);
    }, [summary]);

    return (
        <div className="bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-white mb-2">Usage Log Summarizer</h2>
            <p className="text-gray-400 mb-4">Paste raw text logs below and the AI will generate a summary.</p>
            
            <div className="space-y-4">
                <textarea
                    value={logs}
                    onChange={(e) => setLogs(e.target.value)}
                    placeholder="Paste usage logs here..."
                    className="w-full h-64 p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200 font-mono text-sm"
                    disabled={isLoading}
                />
                
                <div className="flex justify-end">
                    <button
                        onClick={handleSummarize}
                        disabled={isLoading || !logs.trim()}
                        className="px-6 py-2 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
                    >
                        {isLoading ? <TextLoadingSpinner /> : '✨ Summarize Logs'}
                    </button>
                </div>
            </div>

            {(isLoading || error || summary) && (
                <div className="mt-6 pt-6 border-t border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-200 mb-3">Analysis Result</h3>
                    {error && (
                        <div className="p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-md">
                            <p><strong>Error:</strong> {error}</p>
                        </div>
                    )}
                    {isLoading && !summary && <TextLoadingSpinner />}
                    {summary && (
                         <div
                            className="prose prose-invert max-w-none prose-headings:text-blue-300"
                            dangerouslySetInnerHTML={{ __html: outputHtml }}
                        />
                    )}
                </div>
            )}
        </div>
    );
};
