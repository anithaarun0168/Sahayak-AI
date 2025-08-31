import React from 'react';

const OfflineBanner: React.FC = () => {
    return (
        <div className="bg-yellow-500 text-black text-center p-2 text-sm font-semibold z-50">
            You are currently offline. The app is running on locally saved data.
        </div>
    );
};

export default OfflineBanner;
