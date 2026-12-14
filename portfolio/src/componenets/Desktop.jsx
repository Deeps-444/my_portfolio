import { useEffect, useRef } from "react";
import DesktopIcon from "./DesktopIcon";
import Dock from "./Dock";
import Window from "./Window";
import TypingTitle from "./TypingTitle";
import Scenery from "./Scenery";
import useWindowManager from "../hooks/useWindowManager";
import Profile from "../sections/Profile";
import Works from "../sections/Works";
import Solving from "../sections/Solving";
import Resume from "../sections/Resume";
import Contact from "../sections/Contact";

const WINDOWS = [
  { id: "profile", title: "C:\\DEEPTI\\profile", Component: Profile },
  { id: "works", title: "C:\\DEEPTI\\works", Component: Works },
  {
    id: "solving",
    title: "C:\\DEEPTI\\solving",
    Component: Solving,
    wide: true,
  },
  { id: "resume", title: "C:\\DEEPTI\\resume", Component: Resume, wide: true },
  { id: "contact", title: "C:\\DEEPTI\\contact", Component: Contact },
];

export default function Desktop() {
  const stageRef = useRef(null);
  const wm = useWindowManager();

  const openWindow = (id) => {
    wm.open(id, stageRef.current ? stageRef.current.clientWidth : 900);
    if (window.matchMedia("(max-width: 820px)").matches) {
      setTimeout(
        () =>
          document
            .getElementById(`w-${id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "start" }),
        60,
      );
    }
  };

  // Only open a window on load if the link asks for one (e.g. /#works).
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (WINDOWS.some((w) => w.id === h))
      wm.open(h, stageRef.current?.clientWidth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // After the greeting finishes typing, open the profile window.
  const showProfile = () => {
    const h = window.location.hash.slice(1);
    if (WINDOWS.some((w) => w.id === h)) return;
    setTimeout(() => wm.open("profile", stageRef.current?.clientWidth), 700);
  };

  return (
    <div className="desk">
      <div className="top">
        <Scenery />
        <div className="col">
          <DesktopIcon
            icon="profile"
            label="profile"
            onClick={() => openWindow("profile")}
          />
          <DesktopIcon
            icon="folder"
            label="works"
            onClick={() => openWindow("works")}
          />
          <DesktopIcon
            icon="bulb"
            label="solving"
            onClick={() => openWindow("solving")}
          />
        </div>

        <main className="stage" ref={stageRef}>
          <TypingTitle onDone={showProfile} />
          {WINDOWS.map(({ id, title, Component, wide }) => (
            <Window
              key={id}
              id={id}
              title={title}
              wide={wide}
              state={wm.wins[id]}
              onClose={() => wm.close(id)}
              onFocus={() => wm.focus(id)}
              onMove={wm.move}
            >
              <Component onOpen={openWindow} />
            </Window>
          ))}
        </main>

        <div className="col">
          <DesktopIcon
            icon="mail"
            label="contact"
            onClick={() => openWindow("contact")}
          />
          <DesktopIcon
            icon="doc"
            label="resume"
            onClick={() => openWindow("resume")}
          />
        </div>
      </div>
      <Dock onOpen={openWindow} />
    </div>
  );
}
