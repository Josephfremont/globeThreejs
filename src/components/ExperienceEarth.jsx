import { OrbitControls } from "@react-three/drei";
import { Earth } from "./Earth";

export const ExperienceEarth = () => {
    return (
        <>
            <OrbitControls/>
            <Earth/>
        </>
    );
};

// export default Experience;