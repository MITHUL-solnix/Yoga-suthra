import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const CobraPose = () => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // Cinematic slow pan up 
    const scale = interpolate(
        frame,
        [0, durationInFrames],
        [1.05, 1.2],
        { extrapolateRight: 'clamp' }
    );

    const translateY = interpolate(
        frame,
        [0, durationInFrames],
        [10, -10],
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
                transform: `scale(${scale}) translateY(${translateY}px)`,
                transformOrigin: 'bottom center'
            }}>
                <Img 
                    src="/images/asanas/cobra.png" 
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </div>
            {/* Soft vignette */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                boxShadow: 'inset 0 0 60px rgba(0,0,0,0.08)',
                pointerEvents: 'none'
            }} />
        </AbsoluteFill>
    );
};
