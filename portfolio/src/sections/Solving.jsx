import { SiLeetcode, SiCodeforces } from 'react-icons/si'
import PixelIcon from '../componenets/PixelIcons'
import { productSkills, steps } from '../data/skills'

// TODO: paste your Codeforces profile link here, e.g. 'https://codeforces.com/profile/your-handle'
const CODEFORCES_URL = ''
const LEETCODE_URL = 'https://leetcode.com/u/deeptipal444/'

const profiles = [
  { name: 'LeetCode', Icon: SiLeetcode, color: '#FFA116', bg: '#fff0b3', href: LEETCODE_URL, text: 'DSA practice, easy to medium problems' },
  { name: 'Codeforces', Icon: SiCodeforces, color: '#1F8ACB', bg: '#bfe6f2', href: CODEFORCES_URL, text: 'Rating 804, learning from contests' },
]

function ProfileCard({ name, Icon, color, bg, href, text }) {
  const inner = (
    <>
      <Icon color={color} size={34} aria-hidden="true" />
      <span><b>{name}</b><span>{text}</span></span>
    </>
  )
  return href ? (
    <a className="pcard" style={{ '--c': bg }} href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <div className="pcard" style={{ '--c': bg }}>{inner}</div>
  )
}

export default function Solving() {
  return (
    <>
      <span className="strip">PROBLEM SOLVING</span>
      <div className="stats">
        <div className="stat"><b>804</b><span>Codeforces rating</span></div>
        <div className="stat"><b>200+</b><span>DSA problems on LeetCode, GFG and HackerRank</span></div>
      </div>
      <div className="profiles">
        {profiles.map((p) => <ProfileCard key={p.name} {...p} />)}
      </div>
      <p>Solving problems taught me to break a messy problem into small parts, test an idea quickly and explain my reasoning. I use the same habit on products: split the problem into users, options and one metric.</p>

      <span className="strip">HOW I THINK ABOUT PRODUCTS</span>
      <p className="mute">I like to build, and I like to ask why it should exist. These are the habits I bring to a team.</p>
      <div className="skills">
        {productSkills.map((s) => (
          <div className="skill" key={s.title}>
            <PixelIcon name={s.icon} size={30} />
            <div><b>{s.title}</b><span>{s.text}</span></div>
          </div>
        ))}
      </div>

      <span className="strip">MY APPROACH</span>
      <ol className="steps">
        {steps.map(([title, text]) => (
          <li key={title}><div><b>{title}</b><span>{text}</span></div></li>
        ))}
      </ol>
    </>
  )
}
