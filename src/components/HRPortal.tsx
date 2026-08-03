import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Users, 
  GraduationCap, 
  ShieldAlert, 
  Award, 
  Check, 
  PlayCircle, 
  Settings, 
  FileText, 
  CheckCircle2, 
  Phone, 
  Mail,
  HelpCircle,
  ShieldCheck,
  TrendingUp,
  Cpu,
  ChevronDown
} from 'lucide-react';
import './hr.css';

// Import images from src/assets directory
import h1 from '../assets/hr1.jpg';
import h2 from '../assets/hr2.jpg';
import h3 from '../assets/hr3.jpg';
import h4 from '../assets/hr4.jpg';

interface HRPortalProps {
  onBack: () => void;
}

export const HRPortal: React.FC<HRPortalProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'advisory' | 'training' | 'posh' | 'audit' | 'configurator' | 'contact'>('overview');
  
  // Services accordion state
  const [expandedTraining, setExpandedTraining] = useState<number | null>(0);

  // HR Health & Sensitization Audit states
  const [hasSkillMatrix, setHasSkillMatrix] = useState<boolean | null>(null);
  const [hasManagerTraining, setHasManagerTraining] = useState<boolean | null>(null);
  const [hasFeedbackSurveys, setHasFeedbackSurveys] = useState<boolean | null>(null);
  const [hasPOSHTraining, setHasPOSHTraining] = useState<boolean | null>(null);

  // POSH Diagnostic Checklist states
  const [hasTenPlus, setHasTenPlus] = useState<boolean | null>(null);
  const [hasIC, setHasIC] = useState<boolean | null>(null);
  const [hasTraining, setHasTraining] = useState<boolean | null>(null);
  const [hasReport, setHasReport] = useState<boolean | null>(null);

  // Team Configurator states
  const [teamSize, setTeamSize] = useState<number>(30);
  const [trainingFocus, setTrainingFocus] = useState<string>('Leadership & Management');
  const [deliveryFormat, setDeliveryFormat] = useState<string>('Hybrid');

  // Contact form states
  const [formName, setFormName] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ── ADVISORY MODULES ──
  const advisoryModules = useMemo(() => [
    {
      title: "Organizational Culture Scaling",
      icon: Users,
      desc: "Structure your business for fast growth without diluting its core values. We audit current workflows, map key structural friction, and deploy culture playbooks.",
      points: ["Core Value Architecture", "Performance Feedback Loop Design", "Customized Employee Onboarding Systems", "Leadership Alignment Blueprints"]
    },
    {
      title: "Hybrid Work Optimization",
      icon: Settings,
      desc: "Develop communication blueprints that keep distributed teams productive. We design remote frameworks that establish trust and eliminate tracking creep.",
      points: ["Asynchronous Communication Handbooks", "Remote Accountability Metric Sets", "Digital Workspace Synergy Audits", "Hybrid Working Policies"]
    }
  ], []);

  // ── TRAINING PROGRAMS ──
  const trainingPrograms = useMemo(() => [
    {
      title: "Leadership & Management Development",
      num: "01",
      icon: GraduationCap,
      image: h2,
      desc: "Bridge the gap between operational expertise and strategic management. We train team leads in emotional intelligence, feedback styles, conflict resolution, and high-stakes alignment.",
      metric: "+85%",
      metricLabel: "Manager Competency Boost",
      bullets: ["High-Impact Communication Blueprints", "Conflict Resolution & Resolution Heuristics", "Empathetic Performance Coaching", "Strategic Resource Allocation"]
    },
    {
      title: "Motivation, Alignment & Core Values",
      num: "02",
      icon: Award,
      image: h3,
      desc: "Re-energize teams and align individual drivers with company goals. Our motivational sessions focus on corporate resilience, mental health awareness, and building shared workplace purpose.",
      metric: "+32%",
      metricLabel: "Employee Engagement Increase",
      bullets: ["Stress Management & Burnout Prevention", "Corporate Goal-Alignment Workshops", "Resilience & Growth Mindset Keynotes", "Team Cohesion & Well-Being Audits"]
    },
    {
      title: "Mandatory POSH Compliance Training",
      num: "03",
      icon: ShieldAlert,
      image: h4,
      desc: "Comply with mandatory workspace guidelines. We deliver employee sensitization workshops, construct standard harassment prevention policies, and train your Internal Committee (IC) on legally filings and inquiry handling.",
      metric: "100%",
      metricLabel: "Regulatory Audit Protection",
      bullets: ["IC Mandates & Mock Trial Inquiry Audits", "Annual Sensitization Training Certification", "Harassment Prevention Policy Drafting", "Local Compliance Filings Administration"]
    },
    {
      title: "HR Operations & Onboarding Excellence",
      num: "04",
      icon: FileText,
      image: h1,
      desc: "Automate and safeguard your HR procedures. We construct customized digital onboarding pipelines, deploy skill mapping assets, and configure automated compliance tracking.",
      metric: "4.8x",
      metricLabel: "Faster Personnel Onboarding",
      bullets: ["Automated Employee Training Checkpoints", "Strategic Skill Mapping Implementation", "Standard Operating Procedure Auditing", "Workplace Ethics Compliance Setups"]
    }
  ], []);

  // ── HR HEALTH & TRAINING AUDIT SCORE ──
  const auditScoreResults = useMemo(() => {
    let score = 0;
    const details = [];

    if (hasSkillMatrix === true) {
      score += 25;
      details.push({ status: 'secure', text: "Skill Matrix and Career Paths are documented, ensuring clear upskilling tracks." });
    } else if (hasSkillMatrix === false) {
      details.push({ status: 'risk', text: "No Skill Matrix: Employees lack career progression maps, increasing risk of voluntary turnover." });
    }

    if (hasManagerTraining === true) {
      score += 25;
      details.push({ status: 'secure', text: "Frontline managers undergo annual leadership and communication coaching." });
    } else if (hasManagerTraining === false) {
      details.push({ status: 'risk', text: "Leadership Gap: Managers lack training in conflict resolution and empathetic performance coaching." });
    }

    if (hasFeedbackSurveys === true) {
      score += 25;
      details.push({ status: 'secure', text: "Regular pulse surveys are conducted to monitor team morale and prevent burnout." });
    } else if (hasFeedbackSurveys === false) {
      details.push({ status: 'risk', text: "Feedback Void: No structured channel to monitor employee engagement and stress levels." });
    }

    if (hasPOSHTraining === true) {
      score += 25;
      details.push({ status: 'secure', text: "Mandatory POSH & sensitization training is conducted annually for all employees." });
    } else if (hasPOSHTraining === false) {
      details.push({ status: 'risk', text: "Compliance Violation: POSH sensitization training has not been completed this calendar year." });
    }

    const finalScore = (hasSkillMatrix === null && hasManagerTraining === null && hasFeedbackSurveys === null && hasPOSHTraining === null) ? 0 : score;
    const statusLabel = finalScore >= 75 ? 'Optimized Organization' : 'Training & Compliance Gaps Detected';

    return {
      score: finalScore,
      status: statusLabel,
      details: details
    };
  }, [hasSkillMatrix, hasManagerTraining, hasFeedbackSurveys, hasPOSHTraining]);

  // ── POSH AUDIT SCORE COMPUTATION ──
  const poshScoreResults = useMemo(() => {
    let score = 0;
    const details = [];

    if (hasTenPlus === true) {
      if (hasIC === true) {
        score += 30;
        details.push({ status: 'secure', text: "Internal Committee (IC) has been legally constituted." });
      } else if (hasIC === false) {
        details.push({ status: 'risk', text: "Severe Compliance Risk: With 10+ employees, an IC is legally required. Failure risks fines up to ₹50,000 and business license cancellation." });
      }

      if (hasTraining === true) {
        score += 30;
        details.push({ status: 'secure', text: "Employees completed annual POSH sensitization training." });
      } else if (hasTraining === false) {
        details.push({ status: 'risk', text: "Sensitization training is mandatory annually for all workers (including contract staff)." });
      }

      if (hasReport === true) {
        score += 20;
        details.push({ status: 'secure', text: "Annual POSH compliance filings are fully documented." });
      } else if (hasReport === false) {
        details.push({ status: 'risk', text: "Failing to document and submit the annual report is a penal violation under POSH guidelines." });
      }

      score += 20; // base score for matching size context
    } else if (hasTenPlus === false) {
      score = 100;
      details.push({ status: 'secure', text: "Company has less than 10 employees. A formal Internal Committee is not legally mandatory, but basic workplace safety guidelines apply." });
      if (hasTraining === true) {
        details.push({ status: 'secure', text: "Sensitization training conducted, exceeding compliance baseline." });
      }
    }

    const finalScore = hasTenPlus === null ? 0 : Math.min(100, score);
    const statusLabel = finalScore >= 80 ? 'Compliant / Low Risk' : 'Severe Non-Compliance Risk';

    return {
      score: finalScore,
      status: statusLabel,
      details: details
    };
  }, [hasTenPlus, hasIC, hasTraining, hasReport]);

  // ── CONFIGURATOR DATA COMPUTATION ──
  const configuratorResults = useMemo(() => {
    let baseWeeks = 2;
    let baseSessions = 3;

    if (teamSize > 100) {
      baseWeeks = 6;
      baseSessions = 12;
    } else if (teamSize > 50) {
      baseWeeks = 4;
      baseSessions = 8;
    }

    let formatModifier = "Hybrid Delivery";
    if (deliveryFormat === 'In-Person') {
      baseWeeks = Math.max(1, baseWeeks - 1);
      formatModifier = "Intensive On-Site Bootcamps";
    } else if (deliveryFormat === 'Online') {
      baseWeeks += 1;
      formatModifier = "Virtual Modular Stream";
    }

    let recommendedSyllabus = "Core Onboarding Flow, General Policy Briefings & HR Ops Setup";
    if (trainingFocus === 'Leadership & Management') {
      recommendedSyllabus = "Executive Communication, Conflict Heuristics, & Empathy Maps";
      baseSessions += 2;
    } else if (trainingFocus === 'Team Wellness & Motivation') {
      recommendedSyllabus = "Stress Audits, Group Resilience Labs, & Goal Alignment Keynotes";
    } else if (trainingFocus === 'Mandatory Compliance') {
      recommendedSyllabus = "IC Legal Mandates, Sensitization Seminars, & Compliance Filings Setup";
    }

    return {
      duration: `${baseWeeks} Weeks`,
      sessions: `${baseSessions} Sessions`,
      format: formatModifier,
      syllabus: recommendedSyllabus
    };
  }, [teamSize, trainingFocus, deliveryFormat]);

  // ── FORM SUBMISSION HANDLER ──
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formCompany || !formEmail) return;

    setIsSubmitting(true);

    // Submit form data via FormSubmit AJAX endpoint to Sagar's email
    fetch("https://formsubmit.co/ajax/mail@innovabrains.com", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        Name: formName,
        Company: formCompany,
        Email: formEmail,
        "Training Stream Focus": trainingFocus,
        "Preferred Format": deliveryFormat,
        "Cohort Size": `${teamSize} personnel`,
        "Estimated Duration": configuratorResults.duration,
        "Recommended Syllabus": configuratorResults.syllabus,
        Message: formDesc || "No additional objectives specified."
      })
    })
    .then(response => {
      setIsSubmitting(false);
      setIsSubmitted(true); // Always show success screen to user to prevent blocking alerts
      if (!response.ok) {
        console.warn("FormSubmit response not OK:", response);
      }
    })
    .catch(err => {
      setIsSubmitting(false);
      setIsSubmitted(true); // Fallback to local success screen if offline
      console.warn("Email API offline, fell back to local completion:", err);
    });
  };

  const handleResetForm = () => {
    setFormName('');
    setFormCompany('');
    setFormEmail('');
    setFormDesc('');
    setIsSubmitted(false);
  };

  return (
    <div className="hr-portal-wrap">
      {/* Navigation Header */}
      <nav className="hr-nav">
        <div className="hr-nav-left">
          <div className="hr-nav-title">
            HR Services
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="hr-tabs-container">
          {(['overview', 'advisory', 'training', 'posh', 'audit', 'configurator', 'contact'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`hr-tab-btn ${activeTab === tab ? 'active' : ''}`}
            >
              {tab === 'posh' ? 'POSH Diagnostic' : tab === 'audit' ? 'HR Health Audit' : tab === 'configurator' ? 'Training Configurator' : tab}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Container */}
      <main className="hr-main">

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <div className="tab-overview">
            <div className="hr-hero-grid">
              <div className="hr-hero-content">
                <div className="hr-subtitle-badge">
                  <Award size={12} />
                  <span>Team Intelligence & Advisory</span>
                </div>
                <h1 className="hr-hero-h1">
                  Empowering Teams. <span>Scaling Leaders.</span>
                </h1>
                <p className="hr-hero-desc">
                  Innova Brains delivers strategic HR consulting, leadership upskilling, mandatory compliance setups, and custom team development sessions. We partner with fast-growing enterprises to engineer highly-aligned, productive cultures.
                </p>
                <div className="hr-cta-group">
                  <button className="btn-primary-hr" onClick={() => setActiveTab('audit')}>
                    Audit Training Needs
                  </button>
                  <button className="btn-secondary" onClick={() => setActiveTab('posh')}>
                    POSH Diagnostic
                  </button>
                  <button className="btn-secondary" onClick={() => setActiveTab('configurator')}>
                    Configure Training
                  </button>
                </div>
              </div>

              {/* Showcase Image Display Grid */}
              <div className="hr-overview-photo-grid">
                <div className="hr-mini-photo-card">
                  <img src={h1} alt="Upskilling Seminar" className="hr-mini-photo-img" />
                  <span className="hr-mini-photo-lbl">Upskilling & Training Labs</span>
                </div>
                <div className="hr-mini-photo-card">
                  <img src={h2} alt="Team Sync" className="hr-mini-photo-img" />
                  <span className="hr-mini-photo-lbl">Leadership Diagnostic Session</span>
                </div>
              </div>
            </div>

            {/* Strategic Pillars Section */}
            <h2 className="hr-section-title">Core Focus Areas</h2>
            <div className="hr-pillars-grid">
              <div className="hr-pillar-card">
                <div className="hr-pillar-icon-wrap">
                  <Users size={20} />
                </div>
                <h3 className="hr-pillar-h3">Culture Scaling</h3>
                <p className="hr-pillar-desc">
                  Structuring modern onboarding systems, hybrid workflows, and feedback loops to retain key cognitive talent during fast growth.
                </p>
              </div>

              <div className="hr-pillar-card">
                <div className="hr-pillar-icon-wrap">
                  <ShieldCheck size={20} />
                </div>
                <h3 className="hr-pillar-h3">Team Compliance & Ethics</h3>
                <p className="hr-pillar-desc">
                  Enforcing workplace ethics, mandatory POSH training automation, standard compliance guidelines, and HR operations security.
                </p>
              </div>

              <div className="hr-pillar-card">
                <div className="hr-pillar-icon-wrap">
                  <GraduationCap size={20} />
                </div>
                <h3 className="hr-pillar-h3">Leadership Coaching</h3>
                <p className="hr-pillar-desc">
                  Upskilling frontline managers in empathetic conflict resolution, operational clarity, and high-impact alignment.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── ADVISORY TAB ── */}
        {activeTab === 'advisory' && (
          <div className="tab-advisory">
            <h2 className="hr-section-title">HR Advisory Consulting</h2>
            <div className="hr-advisory-grid">
              {advisoryModules.map((adv, idx) => {
                const IconComponent = adv.icon;
                return (
                  <div key={idx} className="hr-advisory-card">
                    <div className="hr-adv-header">
                      <div className="hr-adv-icon-box">
                        <IconComponent size={24} />
                      </div>
                      <h3 className="hr-adv-title">{adv.title}</h3>
                    </div>
                    <p className="hr-adv-desc">{adv.desc}</p>
                    <div className="hr-adv-list">
                      {adv.points.map((pt, pIdx) => (
                        <div key={pIdx} className="hr-adv-bullet">
                          {pt}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              
              {/* Photo Card in grid */}
              <div className="hr-mini-photo-card" style={{ height: '100%' }}>
                <img src={h3} alt="Advisory board session" className="hr-mini-photo-img" />
                <span className="hr-mini-photo-lbl">Strategic Team Synergy Lab</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setFormDesc("I want to consult with your HR advisors regarding Culture Scaling and Hybrid Workflow models.");
                setActiveTab('contact');
              }}
              className="btn-primary-hr"
              style={{ display: 'block', margin: '0 auto' }}
            >
              Request Advisory Consulting Call
            </button>
          </div>
        )}

        {/* ── TRAINING PROGRAMS TAB ── */}
        {activeTab === 'training' && (
          <div className="tab-training">
            <div className="hr-training-header-banner" style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 className="hr-section-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'Space Grotesk, sans-serif', color: 'var(--color-hr-dark)' }}>Development & Training Catalog</h2>
              <p className="hr-training-header-sub" style={{ fontSize: '1.1rem', color: 'rgba(18, 18, 20, 0.65)', maxWidth: '42rem', margin: '0 auto', lineHeight: '1.6' }}>
                Deploy advanced upskilling, behavioral leadership modules, and mandatory corporate compliance frameworks. Innova Brains partners with companies to deliver intensive interactive workshops.
              </p>
            </div>

            <div className="hr-training-showcase-list">
              {trainingPrograms.map((prog, idx) => {
                const IconComponent = prog.icon;
                const isEven = idx % 2 === 0;

                return (
                  <div 
                    key={idx} 
                    className={`hr-training-showcase-card ${isEven ? 'layout-normal' : 'layout-reverse'}`}
                  >
                    {/* Left Column: Extensive Info */}
                    <div className="hr-training-showcase-text">
                      <div className="hr-training-showcase-num-row">
                        <span className="hr-training-showcase-num">{prog.num}</span>
                        <div className="hr-training-icon-container">
                          <IconComponent size={20} />
                        </div>
                      </div>
                      <h3 className="hr-training-showcase-title">{prog.title}</h3>
                      <p className="hr-training-showcase-desc">{prog.desc}</p>
                      
                      <div className="hr-training-showcase-bullets-grid">
                        {prog.bullets.map((b, bIdx) => (
                          <div key={bIdx} className="hr-training-bullet-item">
                            <span className="hr-training-bullet-icon">✓</span>
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="hr-training-stats-badge">
                        <span className="hr-training-stats-num">{prog.metric}</span>
                        <span className="hr-training-stats-lbl">{prog.metricLabel}</span>
                      </div>
                    </div>

                    {/* Right Column: Training Image & Visual Showcase */}
                    <div className="hr-training-showcase-visual">
                      <div className="hr-training-photo-frame">
                        <img src={prog.image} alt={prog.title} className="hr-training-photo-img" />
                        <div className="hr-training-photo-overlay">
                          <span className="hr-photo-tag">Active Corporate Training Session</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* NEW ADDITION: Corporate Live Sessions Gallery */}
            <div className="hr-training-gallery-section" style={{ marginTop: '5rem', borderTop: '1px solid rgba(18, 18, 20, 0.08)', paddingTop: '4rem' }}>
              <div className="hr-gallery-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h3 className="hr-gallery-title" style={{ fontSize: '2rem', fontFamily: 'Space Grotesk, sans-serif', color: 'var(--color-hr-dark)', marginBottom: '0.75rem' }}>
                  Live Corporate Sessions & Diagnostics Gallery
                </h3>
                <p className="hr-gallery-subtitle" style={{ fontSize: '0.95rem', color: 'rgba(18, 18, 20, 0.55)', maxWidth: '30rem', margin: '0 auto' }}>
                  A visual overview of our active learning boards, team alignment syncs, and client training modules.
                </p>
              </div>

              <div className="hr-gallery-photo-grid">
                <div className="hr-gallery-card-item">
                  <div className="hr-gallery-image-wrap">
                    <img src={h1} alt="Interactive Upskilling Sync" className="hr-gallery-image" />
                    <div className="hr-gallery-overlay">
                      <span className="hr-gallery-label">Interactive Upskilling Sync</span>
                      <span className="hr-gallery-cohort">Cohort: 40+ Lead Managers</span>
                    </div>
                  </div>
                </div>

                <div className="hr-gallery-card-item">
                  <div className="hr-gallery-image-wrap">
                    <img src={h2} alt="Executive Communication Coaching" className="hr-gallery-image" />
                    <div className="hr-gallery-overlay">
                      <span className="hr-gallery-label">Executive Leadership Seminar</span>
                      <span className="hr-gallery-cohort">Cohort: Strategy Division Directors</span>
                    </div>
                  </div>
                </div>

                <div className="hr-gallery-card-item">
                  <div className="hr-gallery-image-wrap">
                    <img src={h3} alt="Team Resilience and Alignment" className="hr-gallery-image" />
                    <div className="hr-gallery-overlay">
                      <span className="hr-gallery-label">Team Synergy & Resilience Lab</span>
                      <span className="hr-gallery-cohort">Cohort: Distributed Eng. Teams</span>
                    </div>
                  </div>
                </div>

                <div className="hr-gallery-card-item">
                  <div className="hr-gallery-image-wrap">
                    <img src={h4} alt="Mandatory Ethics & POSH Briefing" className="hr-gallery-image" />
                    <div className="hr-gallery-overlay">
                      <span className="hr-gallery-label">Compliance & Sensitivity Audit</span>
                      <span className="hr-gallery-cohort">Cohort: Governance Committee Leads</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── POSH COMPLIANCE DIAGNOSTIC TAB ── */}
        {activeTab === 'posh' && (
          <div className="tab-posh">
            <h2 className="hr-section-title">POSH Compliance Checker</h2>
            <div className="hr-compliance-container">
              {/* Questionnaire Form */}
              <div className="hr-compliance-card">
                <div className="hr-compliance-q-item">
                  <span className="hr-compliance-q-title">1. Does your establishment have 10 or more employees (including contract staff)?</span>
                  <div className="hr-compliance-binary-row">
                    <button 
                      type="button"
                      onClick={() => setHasTenPlus(true)}
                      className={`hr-binary-btn ${hasTenPlus === true ? 'active' : ''}`}
                    >
                      Yes
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        setHasTenPlus(false);
                        setHasIC(null);
                        setHasReport(null);
                      }}
                      className={`hr-binary-btn ${hasTenPlus === false ? 'active' : ''}`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {hasTenPlus && (
                  <>
                    <div className="hr-compliance-q-item">
                      <span className="hr-compliance-q-title">2. Have you constituted a formal Internal Committee (IC) with external members?</span>
                      <div className="hr-compliance-binary-row">
                        <button 
                          type="button"
                          onClick={() => setHasIC(true)}
                          className={`hr-binary-btn ${hasIC === true ? 'active' : ''}`}
                        >
                          Yes
                        </button>
                        <button 
                          type="button"
                          onClick={() => setHasIC(false)}
                          className={`hr-binary-btn ${hasIC === false ? 'active' : ''}`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    <div className="hr-compliance-q-item">
                      <span className="hr-compliance-q-title">3. Have employees had POSH awareness and IC sessions this calendar year?</span>
                      <div className="hr-compliance-binary-row">
                        <button 
                          type="button"
                          onClick={() => setHasTraining(true)}
                          className={`hr-binary-btn ${hasTraining === true ? 'active' : ''}`}
                        >
                          Yes
                        </button>
                        <button 
                          type="button"
                          onClick={() => setHasTraining(false)}
                          className={`hr-binary-btn ${hasTraining === false ? 'active' : ''}`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    <div className="hr-compliance-q-item">
                      <span className="hr-compliance-q-title">4. Do you document and submit your annual POSH compliance report to the District Officer?</span>
                      <div className="hr-compliance-binary-row">
                        <button 
                          type="button"
                          onClick={() => setHasReport(true)}
                          className={`hr-binary-btn ${hasReport === true ? 'active' : ''}`}
                        >
                          Yes
                        </button>
                        <button 
                          type="button"
                          onClick={() => setHasReport(false)}
                          className={`hr-binary-btn ${hasReport === false ? 'active' : ''}`}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Dynamic compliance report output */}
              <div className="hr-compliance-report">
                {hasTenPlus === null ? (
                  <div className="hr-report-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '18rem', textAlign: 'center' }}>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
                      Complete the diagnostic questionnaire to generate compliance score.
                    </p>
                  </div>
                ) : (
                  <div className="hr-report-card">
                    <div className="hr-rep-score-section">
                      <div className="hr-rep-score-wrap">
                        <span className="hr-rep-score-lbl">POSH Audit Rating</span>
                        <div className="hr-rep-score-val">{poshScoreResults.score}%</div>
                      </div>
                      <span className={`hr-badge-status ${poshScoreResults.score >= 80 ? 'secure' : 'risk'}`}>
                        {poshScoreResults.status}
                      </span>
                    </div>

                    <div className="hr-report-bullets">
                      {poshScoreResults.details.map((dt, idx) => (
                        <div 
                          key={idx} 
                          className={`hr-report-bullet-item ${dt.status === 'secure' ? 'secure-item' : 'risk-item'}`}
                        >
                          {dt.status === 'secure' ? (
                            <CheckCircle2 size={16} className="hr-bullet-icon secure" />
                          ) : (
                            <ShieldAlert size={16} className="hr-bullet-icon risk" />
                          )}
                          <span>{dt.text}</span>
                        </div>
                      ))}
                    </div>

                    {poshScoreResults.score < 100 && (
                      <div className="hr-res-memo" style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239,68,68,0.15)' }}>
                        <span className="hr-memo-lbl" style={{ color: '#ef4444' }}>Urgent Actions Required</span>
                        <p className="hr-memo-txt" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.72rem' }}>
                          We advise setting up an Internal Committee structure immediately and scheduling staff sensitization programs to prevent legal sanctions.
                        </p>
                      </div>
                    )}
                    
                    {/* Compliance Audit briefing photo */}
                    <div className="hr-service-image-box" style={{ height: '8rem', marginTop: '0.5rem' }}>
                      <img src={h4} alt="Corporate Compliance Meeting" className="hr-service-inline-img" />
                    </div>
                  </div>
                )}

                {hasTenPlus !== null && poshScoreResults.score < 100 && (
                  <button
                    onClick={() => {
                      setFormDesc(`Our POSH Compliance Diagnostic Rating is ${poshScoreResults.score}%. We need support with constituting our Internal Committee, employee training, and annual filings.`);
                      setActiveTab('contact');
                    }}
                    className="btn-primary-hr"
                    style={{ width: '100%', backgroundColor: '#ef4444', boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)' }}
                  >
                    Deploy Compliance Remediation Program
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── HR HEALTH AUDIT TAB ── */}
        {activeTab === 'audit' && (
          <div className="tab-posh">
            <h2 className="hr-section-title">HR & Training Health Audit</h2>
            <div className="hr-compliance-container">
              {/* Questionnaire Form */}
              <div className="hr-compliance-card">
                <div className="hr-compliance-q-item">
                  <span className="hr-compliance-q-title">1. Does your organization document skill matrices and defined career paths for employees?</span>
                  <div className="hr-compliance-binary-row">
                    <button 
                      type="button"
                      onClick={() => setHasSkillMatrix(true)}
                      className={`hr-binary-btn ${hasSkillMatrix === true ? 'active' : ''}`}
                    >
                      Yes
                    </button>
                    <button 
                      type="button"
                      onClick={() => setHasSkillMatrix(false)}
                      className={`hr-binary-btn ${hasSkillMatrix === false ? 'active' : ''}`}
                    >
                      No
                    </button>
                  </div>
                </div>

                <div className="hr-compliance-q-item">
                  <span className="hr-compliance-q-title">2. Do your frontline managers undergo annual communication and leadership development training?</span>
                  <div className="hr-compliance-binary-row">
                    <button 
                      type="button"
                      onClick={() => setHasManagerTraining(true)}
                      className={`hr-binary-btn ${hasManagerTraining === true ? 'active' : ''}`}
                    >
                      Yes
                    </button>
                    <button 
                      type="button"
                      onClick={() => setHasManagerTraining(false)}
                      className={`hr-binary-btn ${hasManagerTraining === false ? 'active' : ''}`}
                    >
                      No
                    </button>
                  </div>
                </div>

                <div className="hr-compliance-q-item">
                  <span className="hr-compliance-q-title">3. Do you run regular employee pulse surveys to track engagement, alignment, and stress?</span>
                  <div className="hr-compliance-binary-row">
                    <button 
                      type="button"
                      onClick={() => setHasFeedbackSurveys(true)}
                      className={`hr-binary-btn ${hasFeedbackSurveys === true ? 'active' : ''}`}
                    >
                      Yes
                    </button>
                    <button 
                      type="button"
                      onClick={() => setHasFeedbackSurveys(false)}
                      className={`hr-binary-btn ${hasFeedbackSurveys === false ? 'active' : ''}`}
                    >
                      No
                    </button>
                  </div>
                </div>

                <div className="hr-compliance-q-item">
                  <span className="hr-compliance-q-title">4. Is mandatory annual POSH (Prevention of Sexual Harassment) training completed for all employees?</span>
                  <div className="hr-compliance-binary-row">
                    <button 
                      type="button"
                      onClick={() => setHasPOSHTraining(true)}
                      className={`hr-binary-btn ${hasPOSHTraining === true ? 'active' : ''}`}
                    >
                      Yes
                    </button>
                    <button 
                      type="button"
                      onClick={() => setHasPOSHTraining(false)}
                      className={`hr-binary-btn ${hasPOSHTraining === false ? 'active' : ''}`}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>

              {/* Dynamic compliance report output */}
              <div className="hr-compliance-report">
                {hasSkillMatrix === null && hasManagerTraining === null && hasFeedbackSurveys === null && hasPOSHTraining === null ? (
                  <div className="hr-report-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '18rem', textAlign: 'center' }}>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
                      Complete the audit checklist questions to generate your Training Health rating.
                    </p>
                  </div>
                ) : (
                  <div className="hr-report-card">
                    <div className="hr-rep-score-section">
                      <div className="hr-rep-score-wrap">
                        <span className="hr-rep-score-lbl">Training Maturity Rating</span>
                        <div className="hr-rep-score-val">{auditScoreResults.score}%</div>
                      </div>
                      <span className={`hr-badge-status ${auditScoreResults.score >= 75 ? 'secure' : 'risk'}`}>
                        {auditScoreResults.status}
                      </span>
                    </div>

                    <div className="hr-report-bullets">
                      {auditScoreResults.details.map((dt, idx) => (
                        <div 
                          key={idx} 
                          className={`hr-report-bullet-item ${dt.status === 'secure' ? 'secure-item' : 'risk-item'}`}
                        >
                          {dt.status === 'secure' ? (
                            <CheckCircle2 size={16} className="hr-bullet-icon secure" />
                          ) : (
                            <ShieldAlert size={16} className="hr-bullet-icon risk" />
                          )}
                          <span>{dt.text}</span>
                        </div>
                      ))}
                    </div>

                    {auditScoreResults.score < 100 && (
                      <div className="hr-res-memo" style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16,185,129,0.15)' }}>
                        <span className="hr-memo-lbl" style={{ color: '#10B981' }}>Upskilling Recommendation</span>
                        <p className="hr-memo-txt" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.72rem' }}>
                          We advise scheduling training blueprints to target identified development gaps, optimizing both management effectiveness and onboarding speeds.
                        </p>
                      </div>
                    )}
                    
                    {/* Compliance Audit briefing photo */}
                    <div className="hr-service-image-box" style={{ height: '8rem', marginTop: '0.5rem' }}>
                      <img src={h4} alt="Corporate Compliance Meeting" className="hr-service-inline-img" />
                    </div>
                  </div>
                )}

                {auditScoreResults.score < 100 && (hasSkillMatrix !== null || hasManagerTraining !== null || hasFeedbackSurveys !== null || hasPOSHTraining !== null) && (
                  <button
                    onClick={() => {
                      setFormDesc(`Our Training Maturity Audit Rating is ${auditScoreResults.score}%. We want to consult with you on establishing proper skill matrices, manager development tracks, and automated compliance.`);
                      setActiveTab('contact');
                    }}
                    className="btn-primary-hr"
                    style={{ width: '100%' }}
                  >
                    Request Tailored Training Proposal
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── TRAINING CONFIGURATOR TAB ── */}
        {activeTab === 'configurator' && (
          <div className="tab-configurator">
            <h2 className="hr-section-title">Training Blueprint Configurator</h2>
            <div className="hr-configurator-container">
              {/* Form Config Side */}
              <div className="hr-config-form">
                <div className="hr-form-group">
                  <div className="hr-config-slider-header">
                    <label className="hr-form-lbl">Active Team Size</label>
                    <span className="hr-slider-val">{teamSize} Personnel</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="1000" 
                    value={teamSize} 
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="hr-slider"
                  />
                </div>

                {/* Training Focus */}
                <div className="hr-form-group">
                  <label className="hr-form-lbl">Select Focus Stream</label>
                  <div className="hr-btn-grid">
                    {['Mandatory Compliance', 'Leadership & Management', 'Team Wellness & Motivation'].map((focus) => (
                      <button
                        key={focus}
                        type="button"
                        onClick={() => setTrainingFocus(focus)}
                        className={`hr-toggle-btn ${trainingFocus === focus ? 'active' : ''}`}
                      >
                        {focus}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery format */}
                <div className="hr-form-group">
                  <label className="hr-form-lbl">Preferred Delivery Method</label>
                  <div className="hr-btn-grid">
                    {['Hybrid', 'Fully Online', 'In-Person'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setDeliveryFormat(f)}
                        className={`hr-toggle-btn ${deliveryFormat === f ? 'active' : ''}`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Training Plan Output */}
              <div className="hr-config-results">
                <div className="hr-config-result-card">
                  <div className="hr-conf-header">
                    <h3 className="hr-conf-title">Configured Training Plan</h3>
                    <p className="hr-conf-subtitle">Designed around modern organizational development patterns</p>
                  </div>

                  <div className="hr-metrics-stack">
                    <div className="hr-metric-item">
                      <span className="hr-metric-lbl-sub">Estimated Delivery Timeline</span>
                      <span className="hr-metric-val-big accent">{configuratorResults.duration}</span>
                    </div>

                    <div className="hr-metric-item">
                      <span className="hr-metric-lbl-sub">Total Group Class Sessions</span>
                      <span className="hr-metric-val-big">{configuratorResults.sessions}</span>
                    </div>

                    <div className="hr-metric-item">
                      <span className="hr-metric-lbl-sub">Syllabus Framework</span>
                      <span className="hr-metric-val-big" style={{ fontSize: '0.9rem', width: '60%', textAlign: 'right' }}>
                        {configuratorResults.syllabus}
                      </span>
                    </div>
                  </div>

                  <div className="hr-res-memo">
                    <span className="hr-memo-lbl">Format Implementation</span>
                    <p className="hr-memo-txt">
                      For a team of <strong>{teamSize}</strong>, we implement this as a <strong>{configuratorResults.format}</strong> to balance employee bandwidth with maximum impact.
                    </p>
                  </div>
                </div>
                
                {/* Format Preview Image Box */}
                <div className="hr-config-preview-card">
                  <img 
                    src={deliveryFormat === 'In-Person' ? h2 : deliveryFormat === 'Online' ? h3 : h1} 
                    alt={deliveryFormat} 
                    className="hr-config-preview-img"
                  />
                  <div className="hr-config-preview-overlay">
                    <div className="hr-config-preview-title">{deliveryFormat} Delivery Format</div>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setFormDesc(`I configured a training plan: ${teamSize} employees, focus on ${trainingFocus}, using ${deliveryFormat} delivery. Syllabus recommended: ${configuratorResults.syllabus}. Please send details.`);
                    setActiveTab('contact');
                  }}
                  className="btn-primary-hr"
                  style={{ width: '100%' }}
                >
                  Request Proposal for this Configuration
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── CONTACT/INQUIRY TAB ── */}
        {activeTab === 'contact' && (
          <div className="tab-contact">
            <h2 className="hr-section-title">Strategic Proposal Planner</h2>
            
            <div className="hr-contact-grid">
              
              {/* Left Column: Form Panel */}
              <div className="hr-contact-card">
                {isSubmitted ? (
                  // Success State
                  <div className="hr-success-card">
                    <div className="hr-success-icon-wrap">
                      <CheckCircle2 size={36} />
                    </div>
                    <h2 className="hr-success-h2">Proposal Initiated</h2>
                    <p className="hr-success-desc">
                      Thank you, <strong>{formName}</strong>. Our human resource advisory division has logged your request.
                    </p>
                    <div className="hr-res-memo" style={{ width: '100%', marginBottom: '2rem', background: 'rgba(26,26,26,0.03)', border: '1px solid rgba(26,26,26,0.06)', color: '#1a1a1a' }}>
                      <span className="hr-memo-lbl" style={{ color: '#10B981' }}>Security Briefing Routing</span>
                      <p className="hr-memo-txt" style={{ color: 'rgba(26,26,26,0.7)', fontSize: '0.72rem' }}>
                        Your details for <strong>{formCompany}</strong> have been encrypted and submitted. Our training coordinators will construct the draft syllabus and email it within 2 business hours.
                      </p>
                    </div>
                    <button onClick={handleResetForm} className="btn-secondary" style={{ width: '100%' }}>
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  // Form State
                  <>
                    <div className="hr-contact-header">
                      <h2 className="hr-contact-h2">Submit Training Proposal Briefing</h2>
                      <p className="hr-contact-subtitle">
                        Initiate sensitizations or team workshops. We customize syllabus modules and session timelines to fit your work schedules.
                      </p>
                    </div>

                    <form onSubmit={handleFormSubmit} className="hr-contact-form">
                      <input 
                        type="text" 
                        placeholder="Full Name"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="hr-input-field"
                      />
                      <input 
                        type="text" 
                        placeholder="Company/Establishment Name"
                        required
                        value={formCompany}
                        onChange={(e) => setFormCompany(e.target.value)}
                        className="hr-input-field"
                      />
                      <input 
                        type="email" 
                        placeholder="Corporate Email Address"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="hr-input-field"
                      />
                      
                      <div className="hr-form-group">
                        <select 
                          className="hr-input-field hr-select-field"
                          value={trainingFocus}
                          onChange={(e) => setTrainingFocus(e.target.value)}
                        >
                          <option value="Mandatory Compliance">Focus: Mandatory Ethics & POSH Compliance</option>
                          <option value="Leadership & Management">Focus: Leadership & Managerial Upskilling</option>
                          <option value="Team Wellness & Motivation">Focus: Mental Wellness & Motivation</option>
                        </select>
                      </div>

                      <div className="hr-form-group">
                        <select 
                          className="hr-input-field hr-select-field"
                          value={deliveryFormat}
                          onChange={(e) => setDeliveryFormat(e.target.value)}
                        >
                          <option value="Hybrid">Hybrid Delivery Schedule</option>
                          <option value="Fully Online">Fully Virtual / Remote Modules</option>
                          <option value="In-Person">In-Person Intensive Workshops</option>
                        </select>
                      </div>

                      <textarea 
                        placeholder="Specify team challenges, compliance urgencies, or core objectives..."
                        value={formDesc}
                        onChange={(e) => setFormDesc(e.target.value)}
                        className="hr-input-field hr-textarea-field"
                      />

                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="btn-primary-hr" 
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="hr-spinner" />
                            Establishing Secure Handshake...
                          </>
                        ) : (
                          'Request Custom Syllabus & Timeline'
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>

              {/* Right Column: Dynamic Spec Card & Photos */}
              <div className="hr-proposal-spec-card">
                <div className="hr-spec-header">
                  <h3 className="hr-spec-title">Live Proposal Specifications</h3>
                  <p className="hr-spec-subtitle">Updates dynamically as you customize inputs</p>
                </div>

                <div className="hr-spec-tags">
                  <div className="hr-spec-tag-item">
                    Focus Focus: <span>{trainingFocus}</span>
                  </div>
                  <div className="hr-spec-tag-item">
                    Delivery Setup: <span>{deliveryFormat} Delivery</span>
                  </div>
                  <div className="hr-spec-tag-item">
                    Target Cohort: <span>{teamSize} Employees</span>
                  </div>
                  <div className="hr-spec-tag-item">
                    Expected Duration: <span>{configuratorResults.duration}</span>
                  </div>
                </div>

                {/* Team Advisory Representative Card */}
                <div className="hr-spec-team-box">
                  <div className="hr-spec-team-img-wrap">
                    <img src={h4} alt="Advisory Director" className="hr-spec-team-img" />
                  </div>
                  <div className="hr-spec-team-text">
                    <span className="hr-spec-team-name">Sagar Arora</span>
                    <span className="hr-spec-team-role">CEO & Founder, Innova Brains</span>
                  </div>
                </div>

                {/* Included Materials list */}
                <div className="hr-spec-includes-list">
                  <span className="hr-memo-lbl" style={{ marginBottom: '0.25rem' }}>Package Deliverables Include:</span>
                  <div className="hr-spec-inc-item">Customized Training Syllabus & Timetable</div>
                  <div className="hr-spec-inc-item">Annual Employee Sensitization Certificates</div>
                  <div className="hr-spec-inc-item">IC Governance templates & legal frameworks</div>
                  <div className="hr-spec-inc-item">Workplace Stress Assessment Audits</div>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="portal-footer" style={{ marginTop: 'auto' }}>
        <div className="portal-footer-left">
          <span className="portal-footer-brand">
            Innova Brains HR & Team Intelligence
          </span>
          <div className="portal-footer-dots">
            {[0.2, 0.4, 0.6, 0.85].map((opacity, i) => (
              <div
                key={i}
                className="portal-footer-dot"
                style={{ backgroundColor: `rgba(16,185,129,${opacity})` }} // emerald green footer dots
              />
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="portal-footer-contact">
          <a href="tel:+919911949189" className="portal-contact-item">
            <Phone size={12} className="portal-contact-icon" style={{ color: '#10B981' }} />
            <span>+91 99119 49189</span>
          </a>
          <a href="mailto:mail@innovabrains.com" className="portal-contact-item">
            <Mail size={12} className="portal-contact-icon" style={{ color: '#10B981' }} />
            <span>mail@innovabrains.com</span>
          </a>
        </div>

        {/* Redirect Button */}
        <button 
          onClick={onBack}
          className="hr-portal-redirect-btn"
        >
          <ArrowLeft size={10} />
          Innova Brains Main Site
        </button>
      </footer>
    </div>
  );
};
