import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const ChildsPose = () => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // Calming slow pan down and fade
    const scale = interpolate(
        Math.sin((frame / fps) * Math.PI * 0.3),
        [-1, 1],
        [1.02, 1.1]
    );

    const translateX = interpolate(
        frame,
        [0, durationInFrames],
        [5, -5],
        { extrapolateRight: 'clamp' }
    );

    const opacity = interpolate(
        frame,
        [0, 20],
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
                transform: `scale(${scale}) translateX(${translateX}px)`,
                transformOrigin: 'center center'
            }}>
                <Img 
                    src="/images/asanas/childs.png" 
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
                boxShadow: 'inset 0 0 100px rgba(0,0,0,0.2)',
                pointerEvents: 'none'
            }} />
        </AbsoluteFill>
    );
};
