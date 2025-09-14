import React, { useState, useEffect } from 'react';
import { Trash2, RefreshCw, Download, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AnalysisResult {
    authenticity_score: number;
    threat_level: string;
    detected_anomalies: string[];
}

interface HistoryItem {
    status: string;
    input_media: string;
    analysis_result: AnalysisResult;
}

const HistoryPage: React.FC = () => {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    const fetchHistory = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/history');
            if (!response.ok) {
                throw new Error('Failed to fetch history from the backend.');
            }
            const data: HistoryItem[] = await response.json();
            setHistory(data);
        } catch (error) {
            console.error('Error fetching history:', error);
            // In a real app, you would show an error message to the user
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    const deleteEntry = (fileName: string) => {
        // Since our backend is in-memory, we can only delete from the frontend state.
        // In a real app, this would be an API call to delete from the database.
        setHistory(prev => prev.filter(item => item.input_media !== fileName));
    };

    const reAnalyze = async (fileName: string) => {
        // You would need to re-upload the file for a new analysis.
        // For this demo, we can simulate navigating back to the upload page.
        // A more advanced feature would be to store the file and re-analyze it from here.
        alert(`Navigating to re-analyze: ${fileName}`);
        navigate('/');
    };

    const downloadHistory = () => {
        if (history.length === 0) {
            alert('No history to export.');
            return;
        }
        
        const csvContent = [
            'File Name,Result,Confidence,Date',
            ...history.map(item => {
                const confidence = (item.analysis_result.threat_level === 'High' ? (100 - item.analysis_result.authenticity_score * 100) : item.analysis_result.authenticity_score * 100).toFixed(2);
                return `${item.input_media},${item.analysis_result.threat_level === 'High' ? 'Deepfake' : 'Real'},${confidence}%,${new Date().toLocaleDateString()}`;
            })
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'analysis-history.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Analysis History</h1>
                        <p className="text-xl text-gray-600">
                            View and manage your previous analysis results
                        </p>
                    </div>
                    <button
                        onClick={downloadHistory}
                        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <Download className="w-5 h-5 mr-2" />
                        Export History
                    </button>
                </div>

                {isLoading ? (
                    <div className="text-center p-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-gray-900 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading history...</p>
                    </div>
                ) : history.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                        <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Analysis History</h3>
                        <p className="text-gray-600">Your analysis history will appear here once you start uploading files.</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">File Name</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Result</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Confidence</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {history.map((item, index) => (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{item.input_media}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    item.analysis_result.threat_level === 'High' 
                                                      ? 'bg-red-100 text-red-800' 
                                                      : 'bg-green-100 text-green-800'
                                                }`}>
                                                    {item.analysis_result.threat_level === 'High' ? 'Deepfake' : 'Real'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-16 bg-gray-200 rounded-full h-2">
                                                        <div
                                                            className={`h-2 rounded-full ${
                                                                (item.analysis_result.threat_level === 'High' ? (100 - item.analysis_result.authenticity_score * 100) : item.analysis_result.authenticity_score * 100) > 80 ? 'bg-green-500' : 
                                                                (item.analysis_result.threat_level === 'High' ? (100 - item.analysis_result.authenticity_score * 100) : item.analysis_result.authenticity_score * 100) > 60 ? 'bg-yellow-500' : 'bg-red-500'
                                                            }`}
                                                            style={{ width: `${(item.analysis_result.threat_level === 'High' ? (100 - item.analysis_result.authenticity_score * 100) : item.analysis_result.authenticity_score * 100).toFixed(2)}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {(item.analysis_result.threat_level === 'High' ? (100 - item.analysis_result.authenticity_score * 100) : item.analysis_result.authenticity_score * 100).toFixed(2)}%
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {new Date().toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="flex items-center justify-center space-x-2">
                                                    <button
                                                        onClick={() => reAnalyze(item.input_media)}
                                                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition-colors"
                                                        title="Re-analyze"
                                                    >
                                                        <RefreshCw className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => deleteEntry(item.input_media)}
                                                        className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HistoryPage;
