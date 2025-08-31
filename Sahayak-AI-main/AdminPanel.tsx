import React, { useState } from 'react';
import { AdminUsageSummarizer } from './admin/AdminUsageSummarizer.tsx';

type AdminTab = 'usage';

const AdminPanel: React.FC = () => {
    const [activeTab, setActiveTab] = useState<AdminTab>('usage');

    const tabs: { id: AdminTab; label: string }[] = [
        { id: 'usage', label: 'Usage Summarizer' },
    ];
    
    const renderContent = () => {
        switch(activeTab) {
            case 'usage':
                return <AdminUsageSummarizer />;
            default:
                return null;
        }
    }

    return (
        <main className="flex-1 p-6 md:p-8 overflow-y-auto bg-gray-900 text-gray-100">
            <div className="max-w-6xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-white">Admin Control Panel</h1>
                    <p className="text-gray-400 mt-1">Analyze application usage data.</p>
                </div>

                <div className="border-b border-gray-700 mb-6">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`${
                                    activeTab === tab.id
                                        ? 'border-blue-500 text-blue-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                <div>
                    {renderContent()}
                </div>
            </div>
        </main>
    );
};

export default AdminPanel;
