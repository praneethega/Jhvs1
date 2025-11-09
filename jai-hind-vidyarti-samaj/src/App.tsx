import { Fragment } from 'react'
import './App.css'
import swamiVivekanandaImg from './assets/swami-vivekananda.jpg'
import subhasChandraBoseImg from './assets/subhas-chandra-bose.jpg'
import studentsCollectiveImg from './assets/students-protest.jpg'
import studentsCollectiveImg2 from './assets/students-protest-2.jpg'
import studentsCollectiveImg3 from './assets/students-protest-3.jpg'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Dimensions', href: '#dimensions' },
  { label: 'Activities', href: '#activities' },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'Inspiration', href: '#inspiration' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Join', href: '#join' },
  { label: 'Contact', href: '#contact' },
]

const milestoneData = [
  {
    year: '2022',
    title: 'Movement Founded',
    description:
      'Simha Venkatesh Raj mobilised students in Hyderabad to champion inclusive campus communities.',
  },
  {
    year: '2023',
    title: 'Leadership Summit',
    description:
      'Student leaders across Telangana crafted the Jai Hind Vidyarthi Samaj charter rooted in service, solidarity, and swaraj.',
  },
  {
    year: '2024',
    title: 'Community Innovation Labs',
    description:
      'Interdisciplinary project labs linked classroom learning with neighbourhood development initiatives.',
  },
  {
    year: '2025',
    title: 'Digital Volunteer Network',
    description:
      'A hybrid mentorship platform connected campuses nationwide to collaborate on civic impact missions.',
  },
]

const dimensions = [
  {
    title: 'Think Bharat',
    description:
      'Policy labs and research forums that equip students to articulate solutions for India’s socio-economic challenges.',
  },
  {
    title: 'MedVision',
    description:
      'Healthcare awareness drives and mentoring circles for medical students serving rural and urban communities alike.',
  },
  {
    title: 'AgriQuest',
    description:
      'Innovation hubs that connect agricultural universities with grassroots farming cooperatives.',
  },
  {
    title: 'Shodh',
    description:
      'Research mentorship initiative nurturing young scholars to publish impactful interdisciplinary work.',
  },
  {
    title: 'Sanskriti Mandal',
    description:
      'Cultural collectives celebrating Indian art forms while providing a platform for emerging student artists.',
  },
  {
    title: 'Global Desi Network',
    description:
      'Support ecosystem for overseas Indian students to stay rooted and contribute to national development.',
  },
]

const inspirationLeaders = [
  {
    name: 'Swami Vivekananda',
    title: 'Spiritual Mentor',
    description:
      'Champion of youth awakening whose teachings inspire students to serve society with strength and compassion.',
    image: swamiVivekanandaImg,
    quote: 'Arise, awake and stop not till the goal is reached.',
    objectPosition: 'center top',
  },
  {
    name: 'Netaji Subhas Chandra Bose',
    title: 'Freedom Revolutionary',
    description:
      'Symbol of fearless leadership who mobilised young Indians to dream of a free and self-reliant nation.',
    image: subhasChandraBoseImg,
    quote: 'Give me blood and I will give you freedom.',
    objectPosition: 'center 30%',
  },
]

const activities = [
  {
    title: 'Campus to Community',
    description:
      'Immersive programs where student teams partner with local leaders to address civic challenges.',
  },
  {
    title: 'Students for Development',
    description:
      'Workshops and hackathons incubating sustainable, student-led solutions for inclusive development.',
  },
  {
    title: 'Rashtriya Kala Mahotsav',
    description:
      'Celebration of India’s vibrant performing arts heritage with inter-state cultural exchanges.',
  },
]

const campaigns = [
  {
    title: 'Mission Sahasi',
    description:
      'Self-defense and confidence building workshops empowering girl students to lead fearlessly.',
  },
  {
    title: 'Nation First, Vote Must',
    description:
      'Voter awareness campaigns that register first-time voters and encourage informed participation.',
  },
  {
    title: 'Samvedna Relief Network',
    description:
      'Rapid response volunteer teams coordinating relief efforts during natural calamities.',
  },
]

const studentGallery = [
  {
    src: studentsCollectiveImg,
    title: 'Campus Unity Drive',
    description: 'Volunteers bringing students together for inter-state cultural immersion.',
  },
  {
    src: studentsCollectiveImg2,
    title: 'Community Outreach',
    description: 'Medical and engineering scholars collaborating on neighbourhood health camps.',
  },
  {
    src: studentsCollectiveImg3,
    title: 'Youth Leadership Circle',
    description: 'Student mentors facilitating career and civic readiness circles on campus.',
  },
]

const faqs = [
  {
    question: 'How can I become a member?',
    answer:
      'Students can apply online or through campus chapters. Orientation sessions run every month.',
  },
  {
    question: 'Do you provide leadership training?',
    answer:
      'Yes, multi-tier leadership labs mentor students in communication, policy, and project management.',
  },
  {
    question: 'How can institutions collaborate?',
    answer:
      'Colleges can partner through memoranda of collaboration focused on student welfare and community uplift.',
  },
]

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <header className="section-heading">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  )
}

export function App() {
  return (
    <Fragment>
      <div className="site-wrapper">
        <div className="contact-floating contact-floating--top">
          <a className="floating-bubble call" href="tel:+919063849998" aria-label="Call now">
            <span aria-hidden="true">📞</span>
            <span>Call</span>
          </a>
          <a
            className="floating-bubble mail"
            href="mailto:jaihindvidyarthisamaj99@gmail.com"
            aria-label="Send an email"
          >
            <span aria-hidden="true">✉️</span>
            <span>Mail</span>
          </a>
          <a
            className="floating-bubble whatsapp"
            href="https://wa.me/919063849998"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <span aria-hidden="true">💬</span>
            <span>WhatsApp</span>
          </a>
        </div>
        <header className="top-bar">
          <div className="logo">
            <span className="logo-mark">JH</span>
            <div>
              <p className="logo-title">Jai Hind Vidyarthi Samaj</p>
              <p className="logo-subtitle">Hyderabad</p>
            </div>
          </div>
          <nav>
            <ul>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main>
          <section className="hero" id="about">
            <div className="hero-content">
              <span className="badge">Since 2022</span>
              <h1>Jai Hind Vidyarthi Samaj</h1>
              <p>
                A dynamic student union rooted in the vision of founder{' '}
                <strong>Simha Venkatesh Raj</strong>, nurturing youth leadership
                for a united and self-reliant India.
              </p>
              <div className="hero-actions">
                <a className="primary" href="#join">
                  Join the Movement
                </a>
                <a className="secondary" href="#campaigns">
                  Explore Campaigns
                </a>
              </div>
            </div>
            <div className="hero-media">
              <img src={studentsCollectiveImg} alt="Students of Jai Hind Vidyarthi Samaj leading a protest" />
            </div>
          </section>

          <section className="mission">
            <div className="mission-card">
              <SectionHeading
                eyebrow="Mission"
                title="Campus to Nation"
                description="We empower students to serve society through academic excellence, cultural pride, and civic action."
              />
            </div>
            <div className="mission-card">
              <SectionHeading
                eyebrow="Vision"
                title="Leadership in Every Student"
                description="From idea labs to social innovation projects, we cultivate responsible citizens ready for tomorrow."
              />
            </div>
            <div className="mission-card">
              <SectionHeading
                eyebrow="Motto"
                title="Service • Solidarity • Swaraj"
                description="Our chapters collaborate across languages, disciplines, and regions to build an inclusive and resilient India."
              />
            </div>
          </section>

          <section className="milestones" id="milestones">
            <SectionHeading
              eyebrow="Journey"
              title="Milestones"
              description="Each decade of service has deepened our commitment to the student community."
            />
            <div className="milestone-grid">
              {milestoneData.map((milestone) => (
                <article key={milestone.year} className="milestone-card">
                  <p className="milestone-year">{milestone.year}</p>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="dimensions" id="dimensions">
            <SectionHeading
              eyebrow="Dimensions of Work"
              title="Transforming Campuses"
              description="Specialized wings nurture diverse talents and channel student energy toward national growth."
            />
            <div className="dimension-grid">
              {dimensions.map((item) => (
                <article key={item.title} className="dimension-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="inspiration" id="inspiration">
            <SectionHeading
              eyebrow="Inspiration"
              title="Icons Who Guide Our Path"
              description="Timeless leaders whose courage and wisdom ignite every Jai Hind Vidyarthi Samaj initiative."
            />
            <div className="inspiration-grid">
              {inspirationLeaders.map((leader) => (
                <article key={leader.name} className="inspiration-card">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="inspiration-image"
                    style={{ objectPosition: leader.objectPosition }}
                  />
                  <div className="inspiration-body">
                    <p className="inspiration-quote">“{leader.quote}”</p>
                    <h3>{leader.name}</h3>
                    <p className="inspiration-title">{leader.title}</p>
                    <p>{leader.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="gallery" id="gallery">
            <SectionHeading
              eyebrow="Student Pulse"
              title="Life Across Our Chapters"
              description="Snapshots of students turning ideas into action for society and the nation."
            />
            <div className="gallery-grid">
              {studentGallery.map((item) => (
                <figure key={item.title} className="gallery-item">
                  <img src={item.src} alt={item.title} />
                  <figcaption>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="activities" id="activities">
            <SectionHeading
              eyebrow="Programs"
              title="Signature Activities"
              description="Holistic student development through experiential learning."
            />
            <div className="activity-grid">
              {activities.map((activity) => (
                <article key={activity.title} className="activity-card">
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="campaigns" id="campaigns">
            <SectionHeading
              eyebrow="Campaigns"
              title="Nation First Initiatives"
              description="Campaigns driven by student volunteers to inspire change."
            />
            <div className="campaign-grid">
              {campaigns.map((campaign) => (
                <article key={campaign.title} className="campaign-card">
                  <h3>{campaign.title}</h3>
                  <p>{campaign.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="faq" id="faq">
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently Asked Questions"
              description="Quick answers to common queries about the movement."
            />
            <div className="faq-grid">
              {faqs.map((faq) => (
                <details key={faq.question} className="faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="join" id="join">
            <div className="join-card">
              <SectionHeading
                eyebrow="Join the Journey"
                title="Be the Change You Want to See"
                description="Sign up to receive updates, volunteer opportunities, and leadership workshops."
              />
              <form className="join-form">
                <div className="form-row">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" name="name" placeholder="Your name" />
                </div>
                <div className="form-row">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-row">
                  <label htmlFor="institution">Institution</label>
                  <input
                    id="institution"
                    name="institution"
                    placeholder="College or University"
                  />
                </div>
                <button type="submit">Submit Interest</button>
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer" id="contact">
          <div className="footer-brand">
            <span className="logo-mark">JH</span>
            <div>
              <p className="logo-title">Jai Hind Vidyarthi Samaj</p>
              <p className="logo-subtitle">
                Founded by Simha Venkatesh Raj • Hyderabad, India
              </p>
            </div>
          </div>
          <div className="footer-columns">
            <div>
              <h3>Contact</h3>
              <p>Email: jaihindvidyarthisamaj99@gmail.com</p>
              <p>Phone: +91 90638 49998</p>
              <p>Instagram: @jaihindvidyarthisamaj</p>
              <p>Address: Hyderabad, Telangana</p>
            </div>
            <div>
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <a href="#milestones">Milestones</a>
                </li>
                <li>
                  <a href="#dimensions">Dimensions</a>
                </li>
                <li>
                  <a href="#activities">Activities</a>
                </li>
                <li>
                  <a href="#join">Join Us</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Stay Updated</h3>
              <p>Sign up for newsletters and campus circulars.</p>
              <button type="button">Subscribe</button>
            </div>
          </div>
          <p className="footer-note">
            © {new Date().getFullYear()} Jai Hind Vidyarthi Samaj. All rights
            reserved.
          </p>
        </footer>
      </div>
    </Fragment>
  )
}

export default App


