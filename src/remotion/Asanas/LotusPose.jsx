import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const LotusPose = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Very gentle rhythmic scaling (breath)
    const scale = interpolate(
        Math.sin((frame / fps) * Math.PI * 0.4),
        [-1, 1],
        [1, 1.05]
    );

    const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', width: '100%', height: '100%', opacity, transform: `scale(${scale})`, transformOrigin: 'center center' }}>
                <Img src="/images/asanas/lotus.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, boxShadow: 'inset 0 0 80px rgba(0,0,0,0.1)', pointerEvents: 'none' }} />
        </AbsoluteFill>
    );
};
