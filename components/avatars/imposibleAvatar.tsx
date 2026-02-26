import "./imposibleAvatar.css";
import Image from "next/image";

const ImposibleAvatar = () => {
  return (
    <div className="avatar">
      <Image
        src="https://madcss.com/avatars/color/adam-argyle.png"
        alt="Adam Argyle"
        height={256}
        width={256}
      />
    </div>
  );
};

export default ImposibleAvatar;
