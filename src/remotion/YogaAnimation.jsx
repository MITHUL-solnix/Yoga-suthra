import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const YogaAnimation = () => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames, width, height } = useVideoConfig();

    // Breathing effect (scale)
    const scale = interpolate(
        Math.sin((frame / fps) * Math.PI),
        [-1, 1],
        [0.8, 1.2]
    );

    // Fade in/out for text
    const opacity = interpolate(
        frame,
        [0, 30, durationInFrames - 30, durationInFrames],
        [0, 1, 1, 0]
    );

    return (
        <AbsoluteFill style={{ 
            background: 'linear-gradient(to bottom, #eff6ff, #dbeafe)',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: 'sans-serif'
        }}>
            {/* Breathing Circle */}
            <div style={{
                width: 400,
                height: 400,
                borderRadius: '50%',
                backgroundColor: '#3b82f6',
                opacity: 0.2,
                transform: `scale(${scale})`,
                position: 'absolute'
            }} />
            
            <div style={{
                width: 250,
                height: 250,
                borderRadius: '50%',
                backgroundColor: '#2563eb',
                opacity: 0.3,
                transform: `scale(${scale * 0.9})`,
                position: 'absolute'
            }} />

            {/* Text */}
            <div style={{
                opacity,
                fontSize: 48,
                fontWeight: 'bold',
                color: '#1e40af',
                textAlign: 'center',
                zIndex: 10
            }}>
                Find Your Inner Peace
            </div>

            <div style={{
                opacity,
                fontSize: 24,
                color: '#3b82f6',
                marginTop: 20,
                zIndex: 10
            }}>
                Yoga Sutra
            </div>
        </AbsoluteFill>
    );
};
