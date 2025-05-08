import { OrbitControls } from "@react-three/drei";
import { Office } from "./Office";

export const ExperienceOffice = () => {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <OrbitControls/>
            <Office/>
        </>
    );
};

// export default Experience;