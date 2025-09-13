import Typewriter from "typewriter-effect";

interface TypingAnimationProps {
  strings: string[];
  autoStart?: boolean;
  loop?: boolean;
}

const TypingAnimation: React.FC<TypingAnimationProps> = ({
  strings,
  autoStart = true,
  loop = true,
}) => {
  return (
    <Typewriter
      options={{
        strings,
        autoStart,
        loop,
      }}
    />
  );
};

export default TypingAnimation;
