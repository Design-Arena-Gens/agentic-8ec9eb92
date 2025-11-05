'use client';

import { useState, useEffect } from 'react';

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 8;

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <>
      <div className="slide-container">
        {/* Slide 1 - Title */}
        <div className={`slide title-slide ${currentSlide === 0 ? 'active' : ''}`}>
          <h1 className="main-title">
            Automated Android Application<br />Vulnerability Scanner
          </h1>
          <p className="subtitle">
            AI-Powered Security Analysis for Android APK Files
          </p>
          <div className="project-info">
            <p><strong>Final Year Project</strong></p>
            <p>Computer Science & Engineering</p>
          </div>
          <div className="slide-number">1 / {totalSlides}</div>
        </div>

        {/* Slide 2 - Problem Statement */}
        <div className={`slide problem-slide ${currentSlide === 1 ? 'active' : ''}`}>
          <h2 className="slide-title">Problem Statement</h2>
          <div className="content-box">
            <ul className="problem-list">
              <li>Traditional security scanners miss complex vulnerabilities</li>
              <li>Manual code review is time-consuming and error-prone</li>
              <li>Lack of contextual understanding in automated tools</li>
              <li>Growing sophistication of Android malware</li>
              <li>Need for comprehensive security analysis</li>
            </ul>
          </div>
          <div className="slide-number">2 / {totalSlides}</div>
        </div>

        {/* Slide 3 - Solution Overview */}
        <div className={`slide solution-slide ${currentSlide === 2 ? 'active' : ''}`}>
          <h2 className="slide-title">Our Solution: Hybrid Analysis Model</h2>
          <div className="solution-grid">
            <div className="solution-card">
              <h3>🔍 Decompilation</h3>
              <p>JADX-based reverse engineering to extract readable source code from APK files</p>
            </div>
            <div className="solution-card">
              <h3>🤖 AI Analysis</h3>
              <p>Gemini API performs deep contextual analysis to identify subtle vulnerabilities</p>
            </div>
            <div className="solution-card">
              <h3>✅ Validation</h3>
              <p>Open-source static analysis tools validate and supplement AI findings</p>
            </div>
          </div>
          <div className="slide-number">3 / {totalSlides}</div>
        </div>

        {/* Slide 4 - System Architecture */}
        <div className={`slide architecture-slide ${currentSlide === 3 ? 'active' : ''}`}>
          <h2 className="slide-title">System Architecture & Workflow</h2>
          <div className="architecture-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>APK Upload</h3>
                <p>User uploads Android application package file</p>
              </div>
            </div>
            <div className="flow-arrow">↓</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Decompilation (JADX)</h3>
                <p>Convert APK to readable Java source code</p>
              </div>
            </div>
            <div className="flow-arrow">↓</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>AI Analysis (Gemini)</h3>
                <p>LLM performs intelligent vulnerability detection</p>
              </div>
            </div>
            <div className="flow-arrow">↓</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Validation & Report</h3>
                <p>Cross-verify findings and generate PDF report</p>
              </div>
            </div>
          </div>
          <div className="slide-number">4 / {totalSlides}</div>
        </div>

        {/* Slide 5 - Key Features */}
        <div className={`slide features-slide ${currentSlide === 4 ? 'active' : ''}`}>
          <h2 className="slide-title">Key Features & Innovation</h2>
          <div className="features-grid">
            <div className="feature-item">
              <h3>🧠 AI-Powered Intelligence</h3>
              <p>Leverages Large Language Models for contextual understanding of code patterns and security risks</p>
            </div>
            <div className="feature-item">
              <h3>🔬 Deep Code Analysis</h3>
              <p>Goes beyond pattern matching to understand complex logical vulnerabilities</p>
            </div>
            <div className="feature-item">
              <h3>📊 Comprehensive Reports</h3>
              <p>Generates detailed PDF reports with vulnerability descriptions and remediation steps</p>
            </div>
            <div className="feature-item">
              <h3>✨ Hybrid Validation</h3>
              <p>Combines AI insights with proven static analysis tools for maximum accuracy</p>
            </div>
          </div>
          <div className="slide-number">5 / {totalSlides}</div>
        </div>

        {/* Slide 6 - Technology Stack */}
        <div className={`slide tech-slide ${currentSlide === 5 ? 'active' : ''}`}>
          <h2 className="slide-title">Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-category">
              <h3>Decompilation</h3>
              <ul className="tech-list">
                <li>JADX - Dex to Java decompiler</li>
                <li>APKTool - Resource extraction</li>
                <li>Baksmali - Disassembler</li>
              </ul>
            </div>
            <div className="tech-category">
              <h3>AI & Analysis</h3>
              <ul className="tech-list">
                <li>Gemini API - LLM analysis</li>
                <li>MobSF - Static analyzer</li>
                <li>AndroBugs - Vulnerability scanner</li>
              </ul>
            </div>
            <div className="tech-category">
              <h3>Backend & Output</h3>
              <ul className="tech-list">
                <li>Python/Node.js - Processing</li>
                <li>ReportLab/PDFKit - PDF generation</li>
                <li>Web Interface - File upload</li>
              </ul>
            </div>
          </div>
          <div className="slide-number">6 / {totalSlides}</div>
        </div>

        {/* Slide 7 - Benefits & Impact */}
        <div className={`slide benefits-slide ${currentSlide === 6 ? 'active' : ''}`}>
          <h2 className="slide-title">Benefits & Impact</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>⚡ Efficiency</h3>
              <p>Automated scanning reduces analysis time from hours to minutes while maintaining thorough coverage</p>
            </div>
            <div className="benefit-card">
              <h3>🎯 Accuracy</h3>
              <p>AI-driven analysis catches subtle vulnerabilities that traditional tools miss</p>
            </div>
            <div className="benefit-card">
              <h3>💰 Cost-Effective</h3>
              <p>Open-source foundation with AI augmentation provides enterprise-grade security at lower cost</p>
            </div>
            <div className="benefit-card">
              <h3>🔒 Security</h3>
              <p>Helps developers and organizations proactively identify and fix security flaws before deployment</p>
            </div>
          </div>
          <div className="slide-number">7 / {totalSlides}</div>
        </div>

        {/* Slide 8 - Thank You */}
        <div className={`slide thankyou-slide ${currentSlide === 7 ? 'active' : ''}`}>
          <div className="thankyou-content">
            <h1>Thank You</h1>
            <p>Questions & Discussion</p>
            <div className="contact-info">
              <p>Automated Android Application Vulnerability Scanner</p>
              <p>Final Year Project</p>
            </div>
          </div>
          <div className="slide-number">8 / {totalSlides}</div>
        </div>
      </div>

      <div className="controls">
        <button
          className="control-btn"
          onClick={prevSlide}
          disabled={currentSlide === 0}
        >
          ← Previous
        </button>
        <button
          className="control-btn"
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
        >
          Next →
        </button>
      </div>
    </>
  );
}
