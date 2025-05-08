import { OrbitControls } from "@react-three/drei";
import { EarthBasic } from "./EarthBasic";

export const ExperienceEarthBasic = () => {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1.5} />
            <OrbitControls/>
            <EarthBasic/>
        </>
    );
};

// export default Experience;