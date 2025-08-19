
import React from 'react';
import { useLocation } from 'react-router-dom';

const Header: React.FC = () => {
    const location = useLocation();
    const pageTitle = location.pathname.replace('/', '').charAt(0).toUpperCase() + location.pathname.slice(2);

    return (
        <header className="h-16 flex items-center px-6 bg-card border-b border-border flex-shrink-0">
            <h2 className="text-2xl font-semibold text-foreground">{pageTitle}</h2>
            <div className="ml-auto flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold">
                    JD
                </div>
            </div>
        </header>
    );
};

export default Header;
