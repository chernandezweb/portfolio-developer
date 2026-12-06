import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import {
    faEnvelope,
    faFileDownload,
    faArrowRight,
    faCheck,
    faCopy,
    faMapMarkerAlt,
    faGlobe,
    faLayerGroup,
    faBriefcase,
    faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';
import { useAppContext } from "../../useAppState";
import { useTranslation } from "react-i18next";
import resumeFR from '../../media/Carlos_Hernandez(FR).pdf';
import resumeEN from '../../media/Carlos_Hernandez(EN).pdf';
import avatarProfile from '../../media/avatar-profile.jpg';
import { impactMetrics, skillGroups, careerTimeline, projects } from '../../data/portfolioData';

const featuredProjects = projects.filter(p => p.featured);

const Home = () => {
    const { t } = useTranslation();
    const { state, actions } = useAppContext();
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        actions.setPageName('Home');
    }, [actions]);

    const isFr = state.lang === 'fr';

    const handleCopyEmail = () => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText('chernandezweb@gmail.com').then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2200);
            }).catch(() => {});
        }
    };

    return (
        <motion.div
            className="home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
        >
            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="hero-glow" aria-hidden="true" />
                <div className="section-inner hero-grid">
                    <div className="hero-copy">
                        <h1 className="hero-title">
                            {t('hero-headline-1')}{' '}
                            <span className="hero-title-accent">{t('hero-headline-2')}</span>
                        </h1>

                        <p className="hero-subtitle">
                            {t('home-page-hero-subtitle')}
                        </p>

                        <div className="hero-actions">
                            <Link to="/portfolio-developer/portfolio" className="btn btn-primary">
                                <span>{t('home-page-view-portfolio')}</span>
                                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                            </Link>

                            <a href={resumeEN} target="_blank" rel="noreferrer" className="btn btn-secondary">
                                <FontAwesomeIcon icon={faFileDownload} aria-hidden="true" />
                                <span>{t('home-page-download-resume')} (EN)</span>
                            </a>

                            <a href={resumeFR} target="_blank" rel="noreferrer" className="btn btn-ghost">
                                <FontAwesomeIcon icon={faFileDownload} aria-hidden="true" />
                                <span>{t('home-page-download-resume')} (FR)</span>
                            </a>
                        </div>
                    </div>

                    {/* DEVELOPER PROFILE BENTO CARD */}
                    <aside className="profile-bento-card" aria-label="Developer profile summary">
                        <div className="profile-card-head">
                            <img
                                src={avatarProfile}
                                alt="Carlos Hernandez portrait"
                                className="profile-avatar"
                                width="64"
                                height="64"
                            />
                            <div>
                                <div className="profile-name">Carlos Hernandez</div>
                                <div className="profile-role">{t('profile-role-value')}</div>
                            </div>
                        </div>

                        <div className="profile-meta-list">
                            <div className="profile-meta-row">
                                <span className="meta-label">
                                    <FontAwesomeIcon icon={faMapMarkerAlt} aria-hidden="true" /> {t('profile-location-label')}
                                </span>
                                <span className="meta-value">{t('profile-location-value')}</span>
                            </div>
                            <div className="profile-meta-row">
                                <span className="meta-label">
                                    <FontAwesomeIcon icon={faGlobe} aria-hidden="true" /> {t('profile-languages-label')}
                                </span>
                                <span className="meta-value">{t('profile-languages-value')}</span>
                            </div>
                            <div className="profile-meta-row">
                                <span className="meta-label">
                                    <FontAwesomeIcon icon={faLayerGroup} aria-hidden="true" /> {t('profile-focus-label')}
                                </span>
                                <span className="meta-value meta-mono">{t('profile-focus-value')}</span>
                            </div>
                        </div>

                        <div className="profile-card-footer">
                            <button
                                type="button"
                                className={`copy-email-btn ${copied ? 'is-copied' : ''}`}
                                onClick={handleCopyEmail}
                            >
                                <FontAwesomeIcon icon={copied ? faCheck : faCopy} aria-hidden="true" />
                                <span>{copied ? t('hero-email-copied') : 'chernandezweb@gmail.com'}</span>
                            </button>

                            <div className="social-icon-group">
                                <a
                                    href="https://github.com/chernandezweb"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-icon-btn"
                                    aria-label="GitHub profile"
                                >
                                    <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/carlos-hernandez-7a0177133/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-icon-btn"
                                    aria-label="LinkedIn profile"
                                >
                                    <FontAwesomeIcon icon={faLinkedinIn} aria-hidden="true" />
                                </a>
                                <a
                                    href="mailto:chernandezweb@gmail.com"
                                    className="social-icon-btn"
                                    aria-label="Send email"
                                >
                                    <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>

            {/* IMPACT METRICS BENTO STRIP */}
            <section className="metrics-section" aria-label="Career impact metrics">
                <div className="section-inner">
                    <div className="metrics-grid">
                        {impactMetrics.map((m) => (
                            <div className="metric-card" key={m.id}>
                                <div className="metric-value">{m.value}</div>
                                <div className="metric-label">{isFr ? m.label_fr : m.label_en}</div>
                                <div className="metric-detail">{isFr ? m.detail_fr : m.detail_en}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED CASE STUDIES PREVIEW */}
            <section className="content-section">
                <div className="section-inner">
                    <div className="section-header-row">
                        <div>
                            <span className="section-eyebrow">{t('featured-eyebrow')}</span>
                            <h2 className="section-title">
                                {t('featured-title-1')} <span>{t('featured-title-2')}</span>
                            </h2>
                        </div>
                        <Link to="/portfolio-developer/portfolio" className="section-link-cta">
                            <span>{t('featured-view-all')}</span>
                            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="featured-grid">
                        {featuredProjects.map((project) => (
                            <article className="featured-card" key={project.id}>
                                <Link to="/portfolio-developer/portfolio" className="featured-thumb-link">
                                    <div className="browser-chrome" aria-hidden="true">
                                        <span /><span /><span />
                                    </div>
                                    <div className="featured-thumb-wrap">
                                        <img
                                            src={project.images[0]}
                                            alt={isFr && project.title_fr ? project.title_fr : project.title}
                                            loading="lazy"
                                        />
                                    </div>
                                </Link>

                                <div className="featured-card-body">
                                    <div className="featured-card-meta">
                                        <span className="company-chip">{isFr ? project.company.replace('Intact Insurance', 'Intact Assurance') : project.company}</span>
                                        <span className="year-label">{isFr ? project.year.replace('Present', 'Présent') : project.year}</span>
                                    </div>
                                    <h3 className="featured-card-title">
                                        {isFr && project.title_fr ? project.title_fr : project.title}
                                    </h3>
                                    <p className="featured-impact-line">
                                        {isFr ? project.impact_fr : project.impact_en}
                                    </p>
                                    <div className="tech-pill-row">
                                        {project.tech.slice(0, 5).map((item) => (
                                            <span className="tech-pill" key={item}>{item}</span>
                                        ))}
                                    </div>
                                    <div className="featured-card-links">
                                        <Link to="/portfolio-developer/portfolio" className="inline-link">
                                            {t('home-page-view-portfolio')} <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                                        </Link>
                                        {project.url && (
                                            <a href={project.url} target="_blank" rel="noreferrer" className="inline-link-muted" aria-label={`Visit ${project.title}`}>
                                                <FontAwesomeIcon icon={faExternalLinkAlt} aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* TECHNICAL STACK BENTO GRID */}
            <section className="content-section surface-alt">
                <div className="section-inner">
                    <div className="section-header-block">
                        <span className="section-eyebrow">{t('skills-eyebrow')}</span>
                        <h2 className="section-title">
                            {t('home-page-skills-title-1')} <span>{t('home-page-skills-title-2')}</span>
                        </h2>
                    </div>

                    <div className="skills-bento-grid">
                        {skillGroups.map((group) => (
                            <div className="skill-bento-card" key={group.id}>
                                <h3 className="skill-card-title">{t(group.labelKey)}</h3>
                                <div className="skill-pill-wrap">
                                    {group.items.map((skill) => (
                                        <span className="skill-pill" key={skill}>{skill}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WORK EXPERIENCE TIMELINE */}
            <section className="content-section">
                <div className="section-inner">
                    <div className="section-header-block">
                        <span className="section-eyebrow">{t('career-eyebrow')}</span>
                        <h2 className="section-title">
                            {t('home-page-career-title-1')} <span>{t('home-page-career-title-2')}</span>
                        </h2>
                    </div>

                    <div className="career-timeline">
                        {careerTimeline.map((job) => (
                            <article className="career-card" key={job.id}>
                                <div className="career-card-header">
                                    <div>
                                        <h3 className="career-role">{isFr ? job.role_fr : job.role_en}</h3>
                                        <div className="career-company">
                                            <FontAwesomeIcon icon={faBriefcase} aria-hidden="true" />
                                            <span>{job.company} • {job.location}</span>
                                        </div>
                                    </div>
                                    <span className="career-period">{isFr ? job.period_fr : job.period_en}</span>
                                </div>

                                <ul className="career-bullets">
                                    {(isFr ? job.bullets_fr : job.bullets_en).map((bullet, idx) => (
                                        <li key={idx}>{bullet}</li>
                                    ))}
                                </ul>

                                <div className="tech-pill-row">
                                    {job.stack.map((tech) => (
                                        <span className="tech-pill" key={tech}>{tech}</span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT CTA & FOOTER */}
            <footer className="site-footer">
                <div className="section-inner">
                    <div className="cta-banner">
                        <div className="cta-banner-copy">
                            <span className="section-eyebrow">{t('cta-eyebrow')}</span>
                            <h2>{t('cta-title')}</h2>
                            <p>{t('cta-subtitle')}</p>
                        </div>
                        <div className="cta-banner-actions">
                            <a href="mailto:chernandezweb@gmail.com" className="btn btn-primary">
                                <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                                <span>chernandezweb@gmail.com</span>
                            </a>
                            <a href="https://www.linkedin.com/in/carlos-hernandez-7a0177133/" target="_blank" rel="noreferrer" className="btn btn-secondary">
                                <FontAwesomeIcon icon={faLinkedinIn} aria-hidden="true" />
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <span>© {new Date().getFullYear()} Carlos Hernandez — Montreal, QC</span>
                    </div>
                </div>
            </footer>
        </motion.div>
    );
};

export default Home;
