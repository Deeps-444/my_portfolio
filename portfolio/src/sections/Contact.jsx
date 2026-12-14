import { FaLinkedin } from "react-icons/fa";
import PixelIcon from "../componenets/PixelIcons";

const links = [
  {
    icon: "mail",
    color: "#c9f0dc",
    href: "mailto:deepti.work.4002@gmail.com",
    label: "deepti.work.4002@gmail.com",
  },
  {
    icon: "profile",
    color: "#ffd9b8",
    href: "tel:+919911264830",
    label: "+91 9911264830",
  },
  {
    Logo: FaLinkedin,
    logoColor: "#0A66C2",
    color: "#bfe6f2",
    href: "https://www.linkedin.com/in/deepti-pal-5a98232ba/",
    label: "linkedin.com/in/deepti-pal",
    external: true,
  },
  {
    icon: "cat",
    color: "#ddd3f7",
    href: "https://github.com/Deeps-444",
    label: "github.com/Deeps-444",
    external: true,
  },
];

export default function Contact() {
  return (
    <>
      <h2>Let’s talk about products</h2>
      <p>
        I’m looking for product or engineering internships where I can build and
        think about users. Send me a note.
      </p>
      {links.map((l) => (
        <a
          key={l.href}
          className="card"
          style={{ "--c": l.color }}
          href={l.href}
          {...(l.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {l.Logo ? (
            <l.Logo color={l.logoColor} size={34} aria-hidden="true" />
          ) : (
            <PixelIcon name={l.icon} size={34} />
          )}
          {l.label}
        </a>
      ))}
    </>
  );
}
