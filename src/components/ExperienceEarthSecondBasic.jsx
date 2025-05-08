import { OrbitControls } from "@react-three/drei";
import { EarthSecondBasic } from "./EarthSecondBasic";

export const ExperienceEarthSecondBasic = () => {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1.5} />
            <OrbitControls/>
            <EarthSecondBasic/>
        </>
    );
};

// export default Experience;