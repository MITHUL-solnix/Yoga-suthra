import React, { useState } from 'react';

const AccordionItem = ({ title, content, isOpen, onClick }) => {
    return (
        <div className="mb-2">
            <button
                className={`w-full flex justify-between items-center px-6 py-4 text-left transition-colors duration-300 font-bold uppercase tracking-wider ${isOpen
                    ? 'bg-yellow-400 text-gray-800'
                    : 'bg-[#e8e4d9] text-[#a07e5e] hover:bg-[#dcd8cc]'
                    }`}
                onClick={onClick}
            >
                <span>{title}</span>
                <span className="text-2xl leading-none font-bold">
                    {isOpen ? '−' : '+'}
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div
                    className="p-6 bg-[#eae7de] text-gray-700 text-lg leading-relaxed article-content"
                    dangerouslySetInnerHTML={{ __html: content }}
                />
            </div>
        </div>
    );
};

const Accordion = ({ items }) => {
    const [openIndex, setOpenIndex] = useState(null);

    const handleClick = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="w-full max-w-4xl mx-auto font-sans">
            {items.map((item, index) => (
                <AccordionItem
                    key={index}
                    title={item.title}
                    content={item.content}
                    isOpen={openIndex === index}
                    onClick={() => handleClick(index)}
                />
            ))}
        </div>
    );
};

export default Accordion;
