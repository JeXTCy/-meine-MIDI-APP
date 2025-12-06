import React from 'react';

interface Props {
    content: string;
    children: React.ReactNode;
    position?: 'top' | 'bottom';
    className?: string;
}

const Tooltip: React.FC<Props> = ({ content, children, position = 'top', className = "w-full" }) => {
    return (
        <div className={`group relative flex flex-col ${className}`}>
            {children}
            <div className={`absolute left-1/2 transform -translate-x-1/2 px-3 py-2 bg-gray-900 border border-gray-700 text-white text-xs rounded-md shadow-xl text-center leading-snug whitespace-nowrap z-50 pointer-events-none hidden group-hover:block w-max max-w-[200px]
                ${position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'}
            `}>
                {content}
                <div className={`absolute left-1/2 transform -translate-x-1/2 border-4 border-transparent
                    ${position === 'top' ? 'top-full border-t-gray-700' : 'bottom-full border-b-gray-700'}
                `}></div>
            </div>
        </div>
    );
};

export default Tooltip;