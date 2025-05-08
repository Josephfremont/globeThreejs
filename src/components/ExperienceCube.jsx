import { OrbitControls } from "@react-three/drei";

export const ExperienceCube = () => {
    return (
        <>
            <OrbitControls/>
            <mesh>
                <boxGeometry/>
                {/* <meshStandardMaterial/> */}
                <meshNormalMaterial/>
            </mesh>
        </>
    );
};

// export default Experience;