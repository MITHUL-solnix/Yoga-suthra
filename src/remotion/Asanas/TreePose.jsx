import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const TreePose = () => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // Cinematic zoom in
    const scale = interpolate(
        frame,
        [0, durationInFrames],
        [1, 1.15],
        { extrapolateRight: 'clamp' }
    );

    // Subtle panning
    const translateY = interpolate(
        frame,
        [0, durationInFrames],
        [0, -15],
        { extrapolateRight: 'clamp' }
    );

    // Fade in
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
                transformOrigin: 'center center'
            }}>
                <Img 
                    src="/images/asanas/tree.png" 
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </div>
            
            {/* Soft vignette for premium look */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                boxShadow: 'inset 0 0 80px rgba(0,0,0,0.1)',
                pointerEvents: 'none'
            }} />
        </AbsoluteFill>
    );
};
