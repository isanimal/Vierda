import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Dribbble,
  Globe2,
  Instagram,
  Lock,
  LogOut,
  Mail,
  Menu,
  MoveLeft,
  MoveRight,
  PenTool,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { apiGet, apiPost, toQuery } from "./api.js";

const designer = {
  name: "Ethan Miles",
  tagline:
    "Designing intuitive interfaces and product systems that make digital experiences feel clear, useful, and memorable.",
  email: "hello@ethanmiles.design",
  heroImage:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
  aboutImage:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
};

const navItems = [
  { label: "Home", id: "home", path: "/" },
  { label: "About Me", id: "about", path: "/" },
  { label: "Service", id: "services", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Testimonials", id: "testimonials", path: "/" },
  { label: "Client Portal", path: "/client-portal" },
];

const stats = [
  ["10+", "Years Experience"],
  ["109+", "Project Completed"],
  ["20/7", "Support Available"],
  ["96%", "Clients Satisfaction"],
];

const services = [
  {
    number: "01",
    title: "UI/UX Design",
    icon: PenTool,
    copy: "Designing interfaces that feel intuitive, purposeful, and easy to use across every important screen.",
  },
  {
    number: "02",
    title: "Web Design",
    icon: Sparkles,
    copy: "Creating modern responsive websites that adapt across devices while keeping the visual story sharp.",
  },
  {
    number: "03",
    title: "Mobile App Design",
    icon: Smartphone,
    copy: "Building mobile-first product flows, app screens, and interaction systems for polished user journeys.",
  },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Header({ user, currentPath }) {
  const [open, setOpen] = useState(false);

  const handleNav = (item) => {
    setOpen(false);
    if (item.path !== "/") {
      window.location.assign(item.path);
      return;
    }

    if (currentPath !== "/") {
      window.location.assign(item.id === "home" ? "/" : `/#${item.id}`);
      return;
    }

    if (item.id === "home") {
      window.history.replaceState(null, "", "/");
    }
    scrollToSection(item.id);
  };

  return (
    <header className="site-header">
      <button className="brand" onClick={() => handleNav(navItems[0])} aria-label="Go to home">
        Ethan Miles
      </button>

      <nav className={open ? "nav is-open" : "nav"} aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={currentPath === item.path && item.path !== "/" ? "is-active" : ""}
            onClick={() => handleNav(item)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        className="button compact desktop-only"
        onClick={() => handleNav(user ? navItems[5] : { id: "contact", path: "/" })}
      >
        {user ? user.role : "Get in touch"}
      </button>
      <button
        className="icon-button mobile-menu"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid">
        <div className="hero-intro">
          <p className="eyebrow">Hello, I'm {designer.name}</p>
          <h1>
            I&apos;m
            <span>Ethan</span>
          </h1>
          <p className="intro-copy">
            Hello, I&apos;m Ethan Miles, a Digital Product Designer passionate about creating meaningful digital
            experiences.
          </p>
          <button className="button" onClick={() => scrollToSection("contact")}>
            Let&apos;s Discuss <ArrowRight size={16} />
          </button>
        </div>

        <div className="hero-portrait">
          <img src={designer.heroImage} alt="Ethan Miles portrait" />
          <span className="watermark">DESIGNER</span>
        </div>

        <div className="hero-side">
          <p className="eyebrow">Follow Me</p>
          <div className="social-row" aria-label="Social links">
            <a href="https://dribbble.com" aria-label="Dribbble">
              <Dribbble size={15} />
            </a>
            <a href="https://behance.net" aria-label="Behance">
              <Globe2 size={15} />
            </a>
            <a href="https://x.com" aria-label="X">
              <X size={15} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram">
              <Instagram size={15} />
            </a>
          </div>
          <p>{designer.tagline}</p>
          <h2>Digital Product Designer</h2>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-shell" id="about">
      <div className="image-panel">
        <img src={designer.aboutImage} alt="Designer working in a bright studio" />
      </div>
      <div className="section-copy">
        <p className="eyebrow">About Me</p>
        <h2>Designing with Purpose, Building with Passion</h2>
        <p>
          As a Digital Product Designer, I create experiences that are both functional and meaningful, blending
          design with development to keep things clear and engaging.
        </p>
        <button className="button secondary" onClick={() => window.location.assign("/portfolio")}>
          View Work <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats section-shell" aria-label="Experience statistics">
      {stats.map(([value, label]) => (
        <div className="stat" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}

function Services() {
  return (
    <section className="services section-shell" id="services">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Service</p>
          <h2>Designing digital solutions that empower your visions</h2>
        </div>
        <p>
          I create user-focused designs and products that blend creativity, function, and innovation to deliver
          real value.
        </p>
      </div>

      <div className="service-grid">
        {services.map(({ number, title, copy, icon: Icon }) => (
          <article className="service-card" key={title}>
            <div className="service-top">
              <span>{number}</span>
              <Icon size={24} />
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Portfolio() {
  const [filters, setFilters] = useState({ search: "", category: "", year: "", sort: "year DESC" });
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const loadProjects = async () => {
    try {
      setError("");
      const query = toQuery(filters);
      const payload = await apiGet(`/api/projects?${query}`);
      setProjects(payload.data || []);
    } catch (loadError) {
      setProjects([]);
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const update = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const openProject = async (id) => {
    try {
      const payload = await apiGet(`/api/projects/${id}`);
      setSelected(payload.data);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  return (
    <section className="portfolio section-shell" id="portfolio">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>Crafting bold ideas through design</h2>
        </div>
        <form
          className="filter-bar"
          onSubmit={(event) => {
            event.preventDefault();
            loadProjects();
          }}
        >
          <label>
            <span>Search</span>
            <input name="search" value={filters.search} onChange={update} placeholder="Project or keyword" />
          </label>
          <label>
            <span>Category</span>
            <select name="category" value={filters.category} onChange={update}>
              <option value="">All</option>
              <option value="Mobile">Mobile</option>
              <option value="Branding">Branding</option>
              <option value="Editorial">Editorial</option>
              <option value="Web">Web</option>
            </select>
          </label>
          <label>
            <span>Sort</span>
            <select name="sort" value={filters.sort} onChange={update}>
              <option value="year DESC">Newest</option>
              <option value="year ASC">Oldest</option>
              <option value="budget DESC">Budget</option>
              <option value="title ASC">Title</option>
            </select>
          </label>
          <button className="button secondary" type="submit">
            <Search size={16} /> Filter
          </button>
        </form>
      </div>
      {error && <p className="inline-error">{error}</p>}
      <div className="portfolio-grid">
        {projects.map((project) => (
          <button className="project-card" key={`${project.id}-${project.title}`} onClick={() => openProject(project.id)}>
            <img src={project.image} alt={`${project.title} project`} />
            <div className="project-overlay">
              <div>
                <h3>{project.title}</h3>
                <p>{project.type}</p>
              </div>
              <span>{project.year}</span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <article className="modal-panel" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <button className="icon-button modal-close" onClick={() => setSelected(null)} aria-label="Close project detail">
              <X size={18} />
            </button>
            <img src={selected.image} alt={`${selected.title} detail`} />
            <p className="eyebrow">{selected.category} / {selected.year}</p>
            <h3>{selected.title}</h3>
            <p>{selected.summary}</p>
            <div className="detail-grid">
              <span>Client</span>
              <strong>{selected.company || "Private"}</strong>
              <span>Status</span>
              <strong>{selected.status}</strong>
              <span>Tools</span>
              <strong>{selected.tools}</strong>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}

function Testimonials() {
  const [filters, setFilters] = useState({ company: "", role: "" });
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(0);
  const [error, setError] = useState("");

  const loadTestimonials = async () => {
    try {
      setError("");
      const payload = await apiGet(`/api/testimonials?${toQuery(filters)}`);
      setItems(payload.data || []);
      setActive(0);
    } catch (loadError) {
      setItems([]);
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const item = items[active];
  const next = () => setActive((value) => (items.length ? (value + 1) % items.length : 0));
  const previous = () => setActive((value) => (items.length ? (value - 1 + items.length) % items.length : 0));

  return (
    <section className="testimonials section-shell" id="testimonials">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Testimonials</p>
          <h2>Testimonials that highlight my work</h2>
        </div>
        <form
          className="filter-bar compact-filter"
          onSubmit={(event) => {
            event.preventDefault();
            loadTestimonials();
          }}
        >
          <label>
            <span>Company</span>
            <input
              name="company"
              value={filters.company}
              onChange={(event) => setFilters((current) => ({ ...current, company: event.target.value }))}
              placeholder="Company"
            />
          </label>
          <label>
            <span>Role</span>
            <input
              name="role"
              value={filters.role}
              onChange={(event) => setFilters((current) => ({ ...current, role: event.target.value }))}
              placeholder="Role"
            />
          </label>
          <button className="button secondary" type="submit">
            Filter
          </button>
        </form>
      </div>

      {error && <p className="inline-error">{error}</p>}
      {item ? (
        <div className="testimonial-card">
          <div className="quote-mark">&ldquo;</div>
          <img src={item.avatar} alt={`${item.name} avatar`} />
          <blockquote>{item.quote}</blockquote>
          <div className="testimonial-footer">
            <div>
              <strong>{item.name}</strong>
              <span>
                {item.role}, {item.company}
              </span>
            </div>
            <div className="carousel-controls">
              <button className="icon-button" onClick={previous} aria-label="Previous testimonial">
                <MoveLeft size={17} />
              </button>
              <button className="icon-button active" onClick={next} aria-label="Next testimonial">
                <MoveRight size={17} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="empty-state">No testimonials found.</p>
      )}
    </section>
  );
}

function Contact() {
  const initialForm = useMemo(() => ({ name: "", email: "", message: "" }), []);
  const [form, setForm] = useState(initialForm);
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookup, setLookup] = useState(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSent(false);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) nextErrors.message = "Message must be at least 10 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await apiPost("/api/inquiries", form);
    setSent(true);
    setLookupEmail(form.email);
    setForm(initialForm);
  };

  const checkStatus = async (event) => {
    event.preventDefault();
    const payload = await apiGet(`/api/inquiries/status?${toQuery({ email: lookupEmail })}`);
    setLookup(payload);
  };

  return (
    <section className="contact section-shell" id="contact">
      <div className="contact-banner">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s Build Something Truly Useful</h2>
          <p>
            Share a project idea, product challenge, or brand direction. I&apos;ll help shape it into a clear
            digital experience.
          </p>
          <a className="mail-link" href={`mailto:${designer.email}`}>
            <Mail size={16} />
            {designer.email}
          </a>
        </div>
        <div className="stacked-forms">
          <form className="contact-form" onSubmit={submitForm} noValidate>
            <label>
              Name
              <input name="name" value={form.name} onChange={updateForm} placeholder="Your name" />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
            <label>
              Email
              <input name="email" value={form.email} onChange={updateForm} placeholder="you@example.com" />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
            <label>
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={updateForm}
                placeholder="Tell me about your project"
                rows="4"
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </label>
            <button className="button" type="submit">
              Send Message <ArrowRight size={16} />
            </button>
            {sent && (
              <p className="success-message">
                <Check size={16} /> Message received.
              </p>
            )}
          </form>

          <form className="status-card" onSubmit={checkStatus}>
            <strong>Inquiry Status</strong>
            <div className="inline-form">
              <input value={lookupEmail} onChange={(event) => setLookupEmail(event.target.value)} placeholder="Email address" />
              <button className="button secondary" type="submit">
                Check
              </button>
            </div>
            {lookup && (
              <p className="status-text">
                {lookup.found ? `Status: ${lookup.inquiry.status}` : "No inquiry found for this email."}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function ClientPortal({ user, setUser }) {
  const [login, setLogin] = useState({ email: "daniel@budispeed.test", password: "client-blue-2026" });
  const [projects, setProjects] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [invoiceFilters, setInvoiceFilters] = useState({ status: "", sort: "due_date DESC" });
  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState("");

  const refreshSession = async () => {
    try {
      const payload = await apiGet("/api/client/me");
      setUser(payload.user);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    refreshSession();
  }, []);

  const loadDashboard = async (activeUser = user) => {
    if (!activeUser) return;
    try {
      const projectPayload = await apiGet(`/api/client/projects?${toQuery({ clientId: activeUser.clientId })}`);
      const invoicePayload = await apiGet(
        `/api/client/invoices?${toQuery({
          clientId: activeUser.clientId,
          status: invoiceFilters.status,
          sort: invoiceFilters.sort,
        })}`
      );
      setProjects(projectPayload.data || []);
      setInvoices(invoicePayload.data || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    if (user) loadDashboard(user);
  }, [user]);

  const submitLogin = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      const payload = await apiPost("/api/client/login", login);
      setUser({ ...payload.user, clientId: payload.user.client_id || payload.user.clientId });
      setMessage("Signed in successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const logout = async () => {
    await apiPost("/api/client/logout", {});
    setUser(null);
    setProjects([]);
    setInvoices([]);
    setReports([]);
  };

  const loadReports = async () => {
    try {
      const payload = await apiGet("/api/admin/reports?range=30&sort=created_at DESC");
      setReports(payload.data || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="portal section-shell" id="portal">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Client Portal</p>
          <h2>Project access for active clients</h2>
        </div>
        <p>Review project status, invoices, and account updates in one private workspace.</p>
      </div>

      {!user ? (
        <form className="portal-card login-card" onSubmit={submitLogin}>
          <div>
            <Lock size={22} />
            <h3>Client Sign In</h3>
            <p>Access your current project workspace.</p>
          </div>
          <label>
            Email
            <input
              value={login.email}
              onChange={(event) => setLogin((current) => ({ ...current, email: event.target.value }))}
              placeholder="client@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={login.password}
              onChange={(event) => setLogin((current) => ({ ...current, password: event.target.value }))}
              placeholder="Password"
            />
          </label>
          <button className="button" type="submit">
            Sign In <ArrowRight size={16} />
          </button>
          {message && <p className="status-text">{message}</p>}
        </form>
      ) : (
        <div className="portal-grid">
          <div className="portal-card account-card">
            <div>
              <p className="eyebrow">Signed In</p>
              <h3>{user.name}</h3>
              <span>{user.email}</span>
            </div>
            <button className="icon-button" onClick={logout} aria-label="Sign out">
              <LogOut size={18} />
            </button>
          </div>

          <div className="portal-card">
            <div className="card-heading">
              <h3>Projects</h3>
              <button className="button secondary" onClick={() => loadDashboard()}>
                Refresh
              </button>
            </div>
            <DataTable
              rows={projects}
              columns={[
                ["title", "Project"],
                ["category", "Category"],
                ["status", "Status"],
                ["budget", "Budget"],
              ]}
            />
          </div>

          <div className="portal-card">
            <div className="card-heading">
              <h3>Invoices</h3>
              <form
                className="mini-filter"
                onSubmit={(event) => {
                  event.preventDefault();
                  loadDashboard();
                }}
              >
                <select
                  value={invoiceFilters.status}
                  onChange={(event) => setInvoiceFilters((current) => ({ ...current, status: event.target.value }))}
                >
                  <option value="">All</option>
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                </select>
                <select
                  value={invoiceFilters.sort}
                  onChange={(event) => setInvoiceFilters((current) => ({ ...current, sort: event.target.value }))}
                >
                  <option value="due_date DESC">Due date</option>
                  <option value="amount DESC">Amount</option>
                  <option value="code ASC">Code</option>
                </select>
                <button className="button secondary" type="submit">
                  Apply
                </button>
              </form>
            </div>
            <DataTable
              rows={invoices}
              columns={[
                ["code", "Invoice"],
                ["amount", "Amount"],
                ["status", "Status"],
                ["due_date", "Due"],
              ]}
            />
          </div>

          {user.role === "admin" && (
            <div className="portal-card admin-card">
              <div className="card-heading">
                <h3>Admin Reports</h3>
                <button className="button secondary" onClick={loadReports}>
                  Load Reports
                </button>
              </div>
              <DataTable
                rows={reports}
                columns={[
                  ["email", "User"],
                  ["action", "Action"],
                  ["ip_address", "IP"],
                  ["created_at", "Date"],
                ]}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function DataTable({ rows, columns }) {
  if (!rows.length) return <p className="empty-state">No records found.</p>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map(([, label]) => (
              <th key={label}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id || `${row.code}-${index}`}>
              {columns.map(([key]) => (
                <td key={key}>{row[key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Footer() {
  const backToTop = () => {
    if (window.location.pathname === "/") {
      scrollToSection("home");
      return;
    }
    window.location.assign("/");
  };

  return (
    <footer className="footer section-shell">
      <strong>{designer.name}</strong>
      <span>Digital product design portfolio.</span>
      <button onClick={backToTop}>Back to top</button>
    </footer>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const syncPath = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", syncPath);
    return () => window.removeEventListener("popstate", syncPath);
  }, []);

  useEffect(() => {
    if (currentPath === "/" && window.location.hash) {
      window.requestAnimationFrame(() => scrollToSection(window.location.hash.slice(1)));
    }
  }, [currentPath]);

  return (
    <>
      <Header user={user} currentPath={currentPath} />
      {currentPath === "/client-portal" ? (
        <main className="page-main">
          <ClientPortal user={user} setUser={setUser} />
        </main>
      ) : currentPath === "/portfolio" ? (
        <main className="page-main">
          <Portfolio />
        </main>
      ) : (
        <main>
          <Hero />
          <About />
          <Stats />
          <Services />
          <Testimonials />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  );
}
