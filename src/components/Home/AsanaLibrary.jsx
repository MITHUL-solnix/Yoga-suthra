import React from 'react';
import AsanaCard from '../YogaDemo/AsanaCard';
import { Link } from 'react-router-dom';

import { TreePose } from '../../remotion/Asanas/TreePose';
import { MountainPose } from '../../remotion/Asanas/MountainPose';
import { CobraPose } from '../../remotion/Asanas/CobraPose';
import { WarriorPose } from '../../remotion/Asanas/WarriorPose';
import { ChildsPose } from '../../remotion/Asanas/ChildsPose';
import { DownwardDog } from '../../remotion/Asanas/DownwardDog';
import { LotusPose } from '../../remotion/Asanas/LotusPose';
import { BridgePose } from '../../remotion/Asanas/BridgePose';
import { TrianglePose } from '../../remotion/Asanas/TrianglePose';
import { StandingForwardBend } from '../../remotion/Asanas/StandingForwardBend';

const AsanaLibrary = () => {
    
    const asanas = [
        { title: "Tree Pose", component: TreePose, color: "#fff7ed", desc: "Improves balance, focus, and strengthens." },
        { title: "Mountain Pose", component: MountainPose, color: "#eff6ff", desc: "Improves posture and bodily awareness." },
        { title: "Cobra Pose", component: CobraPose, color: "#ecfdf5", desc: "Strengthens the spine and stretches chest." },
        { title: "Warrior II", component: WarriorPose, color: "#fef2f2", desc: "Builds stamina and strengthens legs." },
        { title: "Child's Pose", component: ChildsPose, color: "#f5f3ff", desc: "Gently stretches lower back and hips." },
        { title: "Downward Dog", component: DownwardDog, color: "#f0fdf4", desc: "Energizes the body and stretches hamstrings." },
        { title: "Lotus Pose", component: LotusPose, color: "#faf5ff", desc: "Opens the hips and helps deep breathing." },
        { title: "Bridge Pose", component: BridgePose, color: "#fff1f2", desc: "Opens the chest, heart, and shoulders." },
        { title: "Triangle Pose", component: TrianglePose, color: "#fdf4ff", desc: "Strengthens core and improves balance." },
        { title: "Forward Bend", component: StandingForwardBend, color: "#f8fafc", desc: "Stretches hamstrings and calms mind." }
    ];

    return (
        <div className="w-full bg-gray-50 py-16 px-4 md:px-8">
            <div className="max-w-7xl mx-auto my-10 px-3 md:px-2 lg:0">
                <div className="mb-12">
                    <h2 className="text-4xl font-bold text-blue-900 font-serif mb-4 text-center">Essential Yoga Asanas</h2>
                    <p className="text-gray-600 italic max-w-2xl mx-auto text-center">
                        "Yoga is the journey of the self, through the self, to the self." <br/>
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-10 -z-10 mt-10">
                    <div className="rounded-lg md:px-14 py-10 text-white md:col-span-2">
                        <div className="h-[600px] border md:-mr-44 carousel carousel-vertical rounded-box shadow-xl bg-white bg-opacity-50">
                            {asanas.map((asana, index) => (
                                <div key={index} className="carousel-item h-full p-4 w-full">
                                    <div className="card card-compact bg-white shadow-sm w-full h-full flex flex-col pt-6 px-4 pb-4">
                                        <AsanaCard 
                                            title={asana.title} 
                                            description={asana.desc}
                                            component={asana.component}
                                            color={asana.color} 
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-brand rounded-lg md:pl-40 px-4 md:px-14 py-14 text-white md:col-span-3 flex flex-col justify-center bg-orange-400">
                        <h5 className="text-xl md:text-2xl lg:text-3xl font-bold pb-3">MASTER YOUR PRACTICE</h5>
                        <hr className="border-white/40" />
                        <h1 className="font-bold text-3xl md:text-4xl lg:text-6xl py-4">ASANA LIBRARY</h1>
                        <hr className="border-white/40" />
                        <h4 className="text-xl font-semibold text-gray-100 pt-6 leading-relaxed">
                            Explore our beautiful collection of animated poses. Scroll through the interactive cards to visually guide your learning and perfect your alignment. 
                        </h4>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AsanaLibrary;
