import { useState } from "react";
import { Avatar } from "../componenets/PixelIcons";
import { strengths } from "../data/skills";

const PHOTO = "/images/deepti_profile_pic.jpeg";
//`${import.meta.env.BASE_URL}/public/images/deepti profile pic.jpeg`;

export default function Profile({ onOpen }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <>
      <div className="prof">
        <div className="avatar">
          {photoFailed ? (
            <Avatar />
          ) : (
            <img
              src={PHOTO}
              alt="Deepti Pal"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </div>
        <div>
          <p className="hi">hi! i’m</p>
          <h2 className="name">Deepti Pal</h2>
          <p className="mute">Software engineer, moving into product</p>
          <p className="quote">
            “I love to understand how systems work and how we can make them better..”
          </p>
        </div>
      </div>
      <p>
        I’m a computer science student in Pune. I ship full-stack and AI
        projects, and for each one I write down who it’s for, what I chose to
        build and what I’d do next.
      </p>
      <p className="mute">
        B.Tech CSE, Symbiosis Institute of Technology, Pune (2023 to 2027). CGPA
        8.38. Software engineer intern at Cipla Palliative Center in 2025.
      </p>
      <h2>What I bring to a team</h2>
      <ul>
        {strengths.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <button className="btn" onClick={() => onOpen("works")}>
        see my works
      </button>
      <button className="btn" onClick={() => onOpen("contact")}>
        contact me
      </button>
    </>
  );
}
