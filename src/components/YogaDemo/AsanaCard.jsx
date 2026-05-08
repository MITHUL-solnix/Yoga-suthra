import React from 'react';
import { Player } from '@remotion/player';

const AsanaCard = ({ component, title, description, durationInFrames = 150, compositionWidth = 400, compositionHeight = 400, color = "#eff6ff" }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
            <div 
                className="w-full flex items-center justify-center p-4 relative" 
                style={{ backgroundColor: color, height: "250px" }}
            >
                <Player
                    component={component}
                    durationInFrames={durationInFrames}
                    compositionWidth={compositionWidth}
                    compositionHeight={compositionHeight}
                    fps={30}
                    autoPlay
                    loop
                    style={{
                        width: '100%',
                        height: '100%',
                    }}
                />
            </div>
            <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 font-serif">{title}</h3>
                    <p className="text-gray-600 text-sm">{description}</p>
                </div>
            </div>
        </div>
    );
};

export default AsanaCard;
