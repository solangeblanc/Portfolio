import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Code, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from './data/projects';

const EMAIL = 'solblanc47@gmail.com';

const CATEGORY_LABELS: Partial<Record<ProjectCategory, string>> = {
  all: 'Todos',
  web: 'Aplicaciones web',
  desktop: 'Escritorio y móvil',
  'games-2d': 'Videojuegos',
  blender: 'Diseño y 3D',
  'vanilla-js': 'Práctica en JavaScript',
};

const SKILLS = [
  { title: 'Desarrollo web', items: 'HTML · CSS · JavaScript · TypeScript · React · Tailwind CSS · Vite · Next.js · Node.js · Express · PHP · Laravel · PostgreSQL · REST API · Git y GitHub' },
  { title: 'Aplicaciones', items: 'Python · CustomTkinter · Supabase · SQLite' },
  { title: 'Experiencias interactivas', items: 'Unity · C# · Construct' },
  { title: 'Diseño y 3D', items: 'Blender · Fusion 360 · UI/UX' },
];

function ProjectMedia({ project }: { project: Project }) {
  const images = project.gallery?.length ? project.gallery : [project.mediaSrc];
  const [index, setIndex] = useState(0);
  const [fit, setFit] = useState<'cover' | 'contain'>('cover');

  useEffect(() => setIndex(0), [project.id]);
  useEffect(() => setFit('cover'), [index, project.id]);

  return (
    <div className="project-media">
      <img
        src={images[index] ?? project.mediaSrc}
        alt={`${project.title}${project.galleryCaptions?.[index] ? ` — ${project.galleryCaptions[index]}` : ''}`}
        loading="lazy"
        style={{ objectFit: fit }}
        onLoad={(e) => {
          const img = e.currentTarget;
          const proporcion = img.naturalWidth / img.naturalHeight;
          setFit(Math.abs(Math.log(proporcion / 2)) > 0.35 ? 'contain' : 'cover');
        }}
      />
      {images.length > 1 && (
        <>
          <button className="gallery-arrow gallery-arrow--prev" type="button" onClick={() => setIndex((current) => (current === 0 ? images.length - 1 : current - 1))} aria-label="Imagen anterior">‹</button>
          <button className="gallery-arrow gallery-arrow--next" type="button" onClick={() => setIndex((current) => (current + 1) % images.length)} aria-label="Imagen siguiente">›</button>
          <span className="gallery-count">{index + 1} / {images.length}</span>
        </>
      )}
      {project.galleryCaptions?.[index] && <span className="gallery-caption">{project.galleryCaptions[index]}</span>}
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try { localStorage.setItem('theme', darkMode ? 'dark' : 'light'); } catch { /* almacenamiento opcional */ }
  }, [darkMode]);

  const featuredProjects = useMemo(() => PROJECTS.filter((project) => project.featured), []);
  const filteredProjects = useMemo(
    () => category === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === category),
    [category],
  );
  const visibleProjects = category === 'all' && !showAll ? PROJECTS.filter((project) => !project.featured) : filteredProjects;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="site-shell" id="inicio">
      <header className="site-header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Ir al inicio">
          <span className="brand-mark">SB</span>
          <span>Solange Blanc<span className="brand-dot">.</span></span>
        </a>

        <button className="menu-toggle icon-button" type="button" aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <nav className={`main-nav ${mobileMenuOpen ? 'main-nav--open' : ''}`} aria-label="Navegación principal">
          <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
          <a href="#sobre-mi" onClick={closeMenu}>Sobre mí</a>
          <a href="#habilidades" onClick={closeMenu}>Habilidades</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
          <button className="icon-button theme-toggle" type="button" onClick={() => setDarkMode((value) => !value)} aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}>
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <span className="eyebrow"><span className="status-dot" /> Portfolio · Desarrollo de software</span>
            <h1>Hola, soy <span>Solange Blanc.</span><br />Creo soluciones digitales<br className="desktop-break" /> con código y creatividad.</h1>
            <p className="hero-lead">Desarrollo aplicaciones web y de escritorio, videojuegos y experiencias 3D. Me gusta transformar ideas en proyectos funcionales, claros y visualmente cuidados.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">Explorar proyectos <ArrowDown size={17} /></a>
              <a className="button button-secondary" href={`mailto:${EMAIL}`}><Mail size={17} /> Contactarme</a>
            </div>
            <div className="hero-meta">
              <span>Desarrollo web</span><i /> <span>Aplicaciones</span><i /> <span>Experiencias interactivas</span>
            </div>
          </div>
        </section>

        <section className="quick-facts section-wrap" aria-label="Áreas de trabajo">
          <div><strong>01</strong><span>Desarrollo web</span></div>
          <div><strong>02</strong><span>Apps y herramientas</span></div>
          <div><strong>03</strong><span>Videojuegos y 3D</span></div>
          <div><strong>04</strong><span>Diseño de interfaces</span></div>
        </section>

        <section className="section-wrap projects-section" id="proyectos">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Trabajo seleccionado</span>
              <h2>Proyectos <span>destacados</span></h2>
              <p>Una selección de trabajos donde exploro distintas tecnologías y formas de resolver problemas.</p>
            </div>
            <span className="section-index">01 / PROYECTOS</span>
          </div>

          {category === 'all' && !showAll && (
            <div className="featured-grid">
              {featuredProjects.slice(0, 4).map((project, index) => (
                <article className="project-card" key={project.id}>
                  <ProjectMedia project={project} />
                  <div className="project-content">
                    <div className="project-title-row"><span className="project-number">0{index + 1}</span><span className="project-year">{project.year}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="tag-list">{project.tags.slice(0, 5).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    {project.demoUrl && <a className="project-link" href={project.demoUrl} target="_blank" rel="noreferrer">{project.ctaLabel ?? 'Ver proyecto'} <ArrowUpRight size={16} /></a>}
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="all-projects-heading">
            <div><span className="eyebrow">{category === 'all' ? 'Explorá más' : 'Filtro seleccionado'}</span><h2>{category === 'all' ? 'Todos mis proyectos' : CATEGORY_LABELS[category]}</h2></div>
            <span className="project-total">{filteredProjects.length} proyectos</span>
          </div>

          <div className="filter-list" aria-label="Filtrar proyectos">
            {(Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map((item) => (
              <button key={item} type="button" className={`filter-chip ${category === item ? 'filter-chip--active' : ''}`} onClick={() => { setCategory(item); setShowAll(true); }}>
                {CATEGORY_LABELS[item]}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article className="project-card project-card--compact" key={project.id}>
                <ProjectMedia project={project} />
                <div className="project-content">
                  <div className="project-title-row"><span className="project-year">{project.year}</span>{project.featured && <span className="featured-label">Destacado</span>}</div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-list">{project.tags.slice(0, 4).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                  {project.demoUrl && <a className="project-link" href={project.demoUrl} target="_blank" rel="noreferrer">{project.ctaLabel ?? 'Ver proyecto'} <ArrowUpRight size={16} /></a>}
                </div>
              </article>
            ))}
          </div>
          {category === 'all' && !showAll && (
            <div className="show-all-wrap"><button className="button button-secondary" type="button" onClick={() => setShowAll(true)}>Ver todos los proyectos <ArrowDown size={16} /></button></div>
          )}
          {category !== 'all' && <div className="show-all-wrap"><button className="text-button" type="button" onClick={() => { setCategory('all'); setShowAll(false); }}>Volver a destacados</button></div>}
        </section>

        <section className="about-section" id="sobre-mi">
          <div className="section-wrap about-layout">
            <div className="portrait-column">
              <div className="portrait-frame">
                <img src="./media/foto-perfil-placeholder.svg" alt="Fotografía de Solange Blanc" className="portrait-image" />
                <span className="portrait-tag">Un poco de mí</span>
              </div>
            </div>
            <div className="about-main">
            <div className="about-heading"><span className="eyebrow">Conoceme</span><h2>Programar también es <span>imaginar.</span></h2><span className="section-index">02 / SOBRE MÍ</span></div>
            <div className="about-copy">
              <p className="about-lead">Soy Solange, desarrolladora con interés en crear experiencias digitales que combinen funcionalidad, diseño y creatividad.</p>
              <p>Mi recorrido incluye proyectos web, aplicaciones de escritorio y móviles, videojuegos y entornos 3D. Disfruto aprender herramientas nuevas, experimentar y encontrar soluciones prácticas a cada desafío.</p>
              <p>Me interesa seguir creciendo en desarrollo de software y participar en proyectos donde pueda aportar una mirada curiosa, comprometida y orientada al detalle.</p>
              <a className="inline-link" href={`mailto:${EMAIL}`}>Hablemos <ArrowUpRight size={16} /></a>
              <a className="inline-link" href="./cv.pdf" download="CV-Solange-Blanc.pdf">Descargar CV <ArrowUpRight size={16} /></a>
            </div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="habilidades">
          <div className="section-heading">
            <div><span className="eyebrow">Herramientas y tecnologías</span><h2>Lo que utilizo <span>para crear.</span></h2><p>Un conjunto de herramientas que fui incorporando a través de proyectos y experiencias prácticas.</p></div>
            <span className="section-index">03 / HABILIDADES</span>
          </div>
          <div className="skills-grid">
            {SKILLS.map((skill, index) => <article className="skill-card" key={skill.title}><span className="skill-number">0{index + 1}</span><h3>{skill.title}</h3><p>{skill.items}</p></article>)}
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">¿Tenés una idea?</span>
            <h2>Hagamos algo <span>interesante.</span></h2>
            <p>Estoy abierta a conversar sobre oportunidades, colaboraciones y nuevos proyectos.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${EMAIL}`}><Mail size={17} /> {EMAIL}</a>
              <button className="button button-secondary" type="button" onClick={copyEmail}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? 'Correo copiado' : 'Copiar correo'}</button>
              <a className="button button-secondary" href="https://github.com/solangeblanc" target="_blank" rel="noreferrer"><Code size={17} /> GitHub <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#inicio"><span className="brand-mark">SB</span><span>Solange Blanc<span className="brand-dot">.</span></span></a>
        <p>Diseñado y desarrollado con curiosidad y dedicación.</p>
        <span>© {new Date().getFullYear()} Solange Blanc</span>
      </footer>
    </div>
  );
}

export default App;