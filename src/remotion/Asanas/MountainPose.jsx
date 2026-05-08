import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const MountainPose = () => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // Cinematic breath - very slow scale up and down
    const scale = interpolate(
        Math.sin((frame / fps) * Math.PI * 0.5),
        [-1, 1],
        [1, 1.08]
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
                transformOrigin: 'bottom center'
            }}>
                <Img 
                    src="/images/asanas/mountain.png" 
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
                background: 'linear-gradient(to top, rgba(0,0,0,0.05), transparent)',
                pointerEvents: 'none'
            }} />
        </AbsoluteFill>
    );
};
