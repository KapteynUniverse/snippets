import Link from "next/link";

const page = () => {
  return (
    <ul>
      <li>
        <Link href="https://tools.rmv.fyi/">Useful Tools</Link>
      </li>
      <li>
        <Link href="https://fedmentor.dev/">Grace Snow</Link>
      </li>
      <li>
        <Link href="https://nerdy.dev/nice-select">Nice Select</Link>
      </li>
      <li>
        <Link href="https://codepen.io/2025/popular/pens/">Popular Pens</Link>
      </li>
      <li>
        <Link href="https://codepen.io/HejChristian/pen/YPzLbYX">
          Turn this later
        </Link>
      </li>
      <li>
        <Link href="https://youtu.be/6LJuWf4ySCI?si=Xx_f6GkBDFSqJkoK">
          Check this too
        </Link>
      </li>
      <li>
        <Link href="https://canwe.dev/">Can i library</Link>
      </li>
    </ul>
  );
};

export default page;
