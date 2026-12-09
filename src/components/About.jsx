import { site } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <Reveal>
          <p className="section-label">01. About Me</p>
          <h2 className="section-title">A Bit About Me</h2>
          <div className="about-grid">
            <div>
              <p>
                I am an {site.title.toLowerCase()} from {site.university}, holding a{' '}
                <strong>{site.degree}</strong>. My engineering journey is driven by a passion for
                solving real industrial problems through automation and robotics — from PLC-driven
                production lines to intelligent machine-vision systems.
              </p>
              <p>
                My practical experience covers PLC programming (Siemens and Mitsubishi), electrical
                wiring, HMI/SCADA development, pneumatic systems, robotics simulation, machine vision
                with OpenCV and YOLO, and mechanical design in SolidWorks. I enjoy working across the
                full stack of an automation project: sensing, control, mechanics and software.
              </p>
              <p>
                <strong>Career objective:</strong> to grow as an automation and robotics engineer,
                contributing to smart manufacturing systems that are reliable, efficient and innovative.
              </p>
            </div>
            <div>
              <ul className="info-list">
                <li><strong>Name</strong> <span>{site.name}</span></li>
                <li><strong>Degree</strong> <span>{site.degree}</span></li>
                <li><strong>University</strong> <span>{site.university}</span></li>
                <li><strong>Interests</strong> <span>Industrial Automation, Robotics, PLC Programming, Machine Vision, Manufacturing Automation, Embedded Systems</span></li>
                <li><strong>Programming</strong> <span>Python, C</span></li>
                <li><strong>Software</strong> <span>Siemens TIA Portal, SolidWorks, OpenCV, Arduino IDE</span></li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
