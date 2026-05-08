import { Composition } from 'remotion';
import { YogaAnimation } from './YogaAnimation';
import { TreePose } from './Asanas/TreePose';
import { MountainPose } from './Asanas/MountainPose';
import { CobraPose } from './Asanas/CobraPose';
import { WarriorPose } from './Asanas/WarriorPose';
import { ChildsPose } from './Asanas/ChildsPose';
import { DownwardDog } from './Asanas/DownwardDog';
import { LotusPose } from './Asanas/LotusPose';
import { BridgePose } from './Asanas/BridgePose';
import { TrianglePose } from './Asanas/TrianglePose';
import { StandingForwardBend } from './Asanas/StandingForwardBend';

export const RemotionRoot = () => {
    return (
        <>
            <Composition
                id="YogaBreathing"
                component={YogaAnimation}
                durationInFrames={150}
                fps={30}
                width={1280}
                height={720}
            />
            <Composition id="TreePose" component={TreePose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="MountainPose" component={MountainPose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="CobraPose" component={CobraPose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="WarriorPose" component={WarriorPose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="ChildsPose" component={ChildsPose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="DownwardDog" component={DownwardDog} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="LotusPose" component={LotusPose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="BridgePose" component={BridgePose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="TrianglePose" component={TrianglePose} durationInFrames={150} fps={30} width={400} height={400} />
            <Composition id="StandingForwardBend" component={StandingForwardBend} durationInFrames={150} fps={30} width={400} height={400} />
        </>
    );
};
