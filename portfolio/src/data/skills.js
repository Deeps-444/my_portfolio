import { FaJava, FaDatabase, FaAws } from 'react-icons/fa'
import { MdApi } from 'react-icons/md'
import {
  SiPython, SiCplusplus, SiJavascript, SiSpringboot, SiHibernate, SiNodedotjs,
  SiFastapi, SiReact, SiMysql, SiMongodb, SiGit, SiGithub, SiRender, SiPostman,
  SiNumpy, SiPandas, SiScikitlearn, SiLangchain, SiLanggraph,
} from 'react-icons/si'

// Logos shown in the "Tools" section of the works window, grouped like the resume.
export const toolGroups = [
  { label: 'Languages', items: [
    { name: 'Java', Icon: FaJava, color: '#E76F00' },
    { name: 'Python', Icon: SiPython, color: '#3776AB' },
    { name: 'C++', Icon: SiCplusplus, color: '#00599C' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
    { name: 'SQL', Icon: FaDatabase, color: '#5B5675' },
  ] },
  { label: 'Backend and frameworks', items: [
    { name: 'Spring Boot', Icon: SiSpringboot, color: '#6DB33F' },
    { name: 'Hibernate', Icon: SiHibernate, color: '#59666C' },
    { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
    { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
    { name: 'ReactJS', Icon: SiReact, color: '#61DAFB' },
    { name: 'REST APIs', Icon: MdApi, color: '#E8735A' },
  ] },
  { label: 'Databases', items: [
    { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
    { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  ] },
  { label: 'Cloud and tools', items: [
    { name: 'Git', Icon: SiGit, color: '#F05032' },
    { name: 'GitHub', Icon: SiGithub, color: '#181717' },
    { name: 'AWS EC2', Icon: FaAws, color: '#FF9900' },
    { name: 'Render', Icon: SiRender, color: '#1F1C18' },
    { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
  ] },
  { label: 'Data and AI', items: [
    { name: 'NumPy', Icon: SiNumpy, color: '#013243' },
    { name: 'Pandas', Icon: SiPandas, color: '#150458' },
    { name: 'Scikit-learn', Icon: SiScikitlearn, color: '#F7931E' },
    { name: 'LangChain', Icon: SiLangchain, color: '#1C3C3C' },
    { name: 'LangGraph', Icon: SiLanggraph, color: '#1C3C3C' },
  ] },
]

export const strengths = [
  'I can build the thing: MERN, Spring Boot, FastAPI, REST APIs.',
  'I’ve shipped for real users, not only for a demo.',
  'I work with ML and AI agents, and I care how they’re measured.',
  'I can talk to engineers in their own terms.',
]

// Product-minded skills, each backed by something I actually did.
export const productSkills = [
  { icon: 'mail', title: 'Communication', text: 'Worked in a 4-member team and handed the app to center staff who use it every day.' },
  { icon: 'profile', title: 'User empathy', text: 'I start from the person’s day: what they do, where it hurts, what they’d skip.' },
  { icon: 'clip', title: 'Prioritising', text: 'Build what people touch every day first, like records, medication schedules and tasks.' },
  { icon: 'chart', title: 'Thinking in metrics', text: 'I look for a number that shows change, like about 60% less manual record keeping.' },
  { icon: 'term', title: 'Talking to engineers', text: 'I can discuss tradeoffs like retries, data models and APIs because I’ve built them.' },
  { icon: 'bulb', title: 'Curiosity', text: 'After every project I write down what I’d explore next.' },
]

export const steps = [
  ['Find the problem and who has it', 'Name the user and the moment that hurts.'],
  ['Talk to users before building', 'Learn what they do today, not what they say they want.'],
  ['List options and cut hard', 'Pick the smallest version that tests the idea.'],
  ['Choose one metric', 'Decide up front what change would count as success.'],
  ['Ship, then learn', 'Put it in front of people and write down what happened.'],
]
