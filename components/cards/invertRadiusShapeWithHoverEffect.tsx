import "./invertRadiusShapeWithHoverEffect.css";
import Image from "next/image";

const InvertRadiusShapeWithHoverEffect = () => {
  return (
    <figure className="alt">
      <Image
        src="https://picsum.photos/id/593/300/300"
        alt="Tiger"
        width={280}
        height={280}
      />
      <figcaption>Tiger</figcaption>
    </figure>
  );
};

export default InvertRadiusShapeWithHoverEffect;
