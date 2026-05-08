import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const WarriorPose = () => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // Cinematic push in
    const scale = interpolate(
        frame,
        [0, durationInFrames],
        [1.2, 1],
        { extrapolateRight: 'clamp' }
    );

    const opacity = interpolate(
        frame,
        [0, 15],
        [0, 1],
        { extrapolateRight: 'clamp' }
    );

    return (
        <AbsoluteFill style={{ 
            backgroundColor: '#fff',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                opacity,
                transform: `scale(${scale})`,
                transformOrigin: 'center center'
            }}>
                <Img 
                    src="/images/asanas/warrior.png" 
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </div>
             <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'radial-gradient(circle, transparent 60%, rgba(0,0,0,0.1) 100%)',
                pointerEvents: 'none'
            }} />
        </AbsoluteFill>
    );
};
