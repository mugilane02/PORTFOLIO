import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Code2, BrainCircuit, Layers3 } from 'lucide-react';

const skills = ['C', 'C++', 'Java', 'Python', 'HTML', 'CSS', 'Problem Solving', 'Programming Fundamentals'];
const projects = [
  { name: 'Engineering Formula Hub', type: 'Academic Project', description: 'A central hub designed to organize engineering formulas and make them easy to find and use.', tags: ['Web Development', 'Engineering'] },
  { name: 'More projects coming soon', type: 'In progress', description: 'I am continuously learning and building practical projects. New work will be added here.', tags: ['Learning', 'Building'] }
];

function App() {
  return <div className="site-shell">
    <nav className="nav">
      <a className="brand" href="#home">M<span>.</span></a>
      <div className="nav-links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
    </nav>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>HELLO, I'M MUGILAN E</motion.p>
          <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.1}}>Building ideas<br/>into <span>digital reality.</span></motion.h1>
          <motion.p className="hero-text" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>AI &amp; ML student · Aspiring Software Developer</motion.p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href="#contact">Get in touch</a></div>
          <div className="hero-meta"><span><MapPin size={15}/> Tamil Nadu, India</span><span className="available"><i/> Open to learning opportunities</span></div>
        </div>
        <div className="visual-wrap" aria-label="Abstract 3D-inspired decorative graphic">
          <div className="orb"><div className="orb-core"/><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-glow"/></div>
          <div className="float-card card-top"><Code2 size={17}/> <span>Developer mindset</span></div>
          <div className="float-card card-bottom"><BrainCircuit size={17}/> <span>AI + ML</span></div>
        </div>
        <a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section about" id="about">
        <div className="section-label">01 / ABOUT</div>
        <div className="about-content"><h2>Curious mind.<br/><span>Continuous learner.</span></h2><div><p>I’m a second-year B.E. student specializing in Computer Science and Engineering (AI &amp; ML) at Ramco Institute of Technology.</p><p>I enjoy learning programming, exploring how intelligent systems work, and turning concepts into practical projects. My current focus is strengthening my development skills through consistent hands-on practice.</p><div className="mini-stats"><div><strong>2029</strong><small>Expected graduation</small></div><div><strong>AI / ML</strong><small>Area of study</small></div></div></div></div>
      </section>

      <section className="section" id="skills">
        <div className="section-label">02 / TOOLKIT</div><div className="section-heading"><h2>Skills I’m growing.</h2><p>Foundations today. Stronger solutions tomorrow.</p></div>
        <div className="skill-grid">{skills.map((s,i)=><motion.div whileHover={{y:-5}} className="skill-card" key={s}><span>0{i+1}</span><strong>{s}</strong><Layers3 size={18}/></motion.div>)}</div>
      </section>

      <section className="section" id="projects">
        <div className="section-label">03 / SELECTED WORK</div><div className="section-heading"><h2>Things I’ve been building.</h2><p>Learning by making, testing, and improving.</p></div>
        <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.name}><div className="project-number">PROJECT / 0{i+1}</div><div className="project-icon"><Code2 size={24}/></div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
      </section>

      <section className="section achievements">
        <div className="section-label">04 / HIGHLIGHTS</div><div className="section-heading"><h2>Milestones so far.</h2></div>
        <div className="achievement-list"><div><span>01</span><strong>NPTEL — Java Programming Certificate</strong><small>Certification</small></div><div><span>02</span><strong>AI/ML Using Python — IIT Madras</strong><small>Certification</small></div><div><span>03</span><strong>Runner-up — Inter-college Hackathon</strong><small>Achievement</small></div></div>
      </section>

      <section className="section contact" id="contact">
        <div className="section-label">05 / CONTACT</div><h2>Have an idea?<br/><span>Let’s connect.</span></h2><p>I’m always glad to connect, learn, and explore new opportunities.</p>
        <a className="button primary" href="mailto:arumugaarunmugilan@gmail.com">Send me an email <ArrowUpRight size={17}/></a>
        <div className="socials"><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:arumugaarunmugilan@gmail.com"><Mail size={18}/> Email</a></div>
      </section>
    </main>
    <footer><span>© 2026 Mugilan E</span><span>Designed with curiosity ✦</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
export default App;
