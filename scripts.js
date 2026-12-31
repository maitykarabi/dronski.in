
:root {
  --bg: #071510;
  --bg-light: #0c2018;
  --surface: #10271d;
  --green: #a8f06a;
  --green-dark: #70c83d;
  --white: #f5f8f3;
  --muted: #a1b0a5;
  --border: rgba(255,255,255,.12);
  --heading: "Space Grotesk", sans-serif;
  --body: "DM Sans", sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 85px;
}

body {
  background: var(--bg);
  color: var(--white);
  font-family: var(--body);
  line-height: 1.7;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}

button {
  font: inherit;
}

::selection {
  background: var(--green);
  color: var(--bg);
}

/* NAVIGATION */

.navbar {
  height: 82px;
  width: 100%;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(7,21,16,.94);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(16px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand img {
  width: 43px;
  height: 43px;
  object-fit: contain;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.brand-copy strong {
  font-family: var(--heading);
  font-size: 19px;
  letter-spacing: 2px;
}

.brand-copy small {
  color: var(--muted);
  font-size: 8px;
  letter-spacing: 1.5px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-links > a {
  font-size: 13px;
  color: #d1dcd3;
  transition: .3s;
}

.nav-links > a:hover {
  color: var(--green);
}

.nav-links .nav-cta {
  background: var(--green);
  color: var(--bg);
  padding: 11px 17px;
  border-radius: 5px;
  font-weight: 700;
}

.nav-links .nav-cta:hover {
  background: white;
  color: var(--bg);
}

.menu-toggle {
  display: none;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.menu-toggle span {
  width: 25px;
  height: 2px;
  display: block;
  background: white;
  margin: 5px;
}

/* HERO */

.hero {
  min-height: 690px;
  height: calc(100vh - 82px);
  max-height: 900px;
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 10%;
  overflow: hidden;
}

.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.hero-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, rgba(3,13,9,.96), rgba(3,13,9,.73) 50%, rgba(3,13,9,.22)),
    linear-gradient(0deg, rgba(3,13,9,.8), transparent 45%);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 760px;
}

.eyebrow,
.section-label,
.category {
  color: var(--green);
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: 700;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
}

.eyebrow span,
.academy-tag span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 14px var(--green);
}

.hero h1 {
  font-family: var(--heading);
  font-size: clamp(46px, 7vw, 86px);
  line-height: 1.06;
  letter-spacing: -3px;
  font-weight: 600;
}

.hero h1 span,
.academy-content h2 span,
.contact-layout h2 span {
  color: var(--green);
}

.hero-content > p {
  color: #c1cec3;
  max-width: 540px;
  margin-top: 25px;
  font-size: 16px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 35px;
}

.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 14px 23px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 700;
  transition: .3s ease;
}

.btn-primary {
  background: var(--green);
  color: #071510;
}

.btn-primary:hover {
  background: white;
  transform: translateY(-3px);
}

.btn-outline {
  border: 1px solid rgba(255,255,255,.4);
  color: white;
}

.btn-outline:hover {
  background: white;
  color: var(--bg);
}

.hero-bottom {
  position: absolute;
  z-index: 2;
  bottom: 28px;
  left: 10%;
  right: 10%;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  color: #bdc9bf;
  font-size: 9px;
  letter-spacing: 2px;
  border-top: 1px solid rgba(255,255,255,.2);
  padding-top: 20px;
}

/* GENERAL SECTIONS */

.section {
  padding: 110px 10%;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin: 25px 0 40px;
}

.section-heading h2,
.intro h2,
.support-section h2 {
  font-family: var(--heading);
  font-size: clamp(34px, 5vw, 55px);
  line-height: 1.15;
  letter-spacing: -1.5px;
  font-weight: 500;
}

.section-heading p,
.support-description {
  color: var(--muted);
  margin-top: 12px;
  font-size: 14px;
}

.intro {
  background: var(--bg-light);
}

.intro-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10%;
  align-items: center;
  margin-top: 30px;
}

.intro-layout > div p {
  color: var(--muted);
  font-size: 15px;
}

.text-link {
  display: inline-block;
  margin-top: 24px;
  color: var(--green);
  font-size: 13px;
  font-weight: 700;
}

/* TECHNOLOGY */

.technology-section {
  background: var(--bg);
}

.technology-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 23px;
}

.feature-card {
  background: var(--surface);
  border: 1px solid var(--border);
  transition: .35s;
}

.feature-card:hover {
  transform: translateY(-7px);
  border-color: rgba(168,240,106,.5);
}

.feature-image {
  height: 235px;
  overflow: hidden;
  position: relative;
}

.feature-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s;
}

.feature-card:hover img {
  transform: scale(1.07);
}

.feature-number {
  position: absolute;
  top: 15px;
  left: 15px;
  background: var(--green);
  color: var(--bg);
  padding: 5px 10px;
  font-weight: 700;
  font-size: 11px;
}

.feature-body {
  padding: 26px 22px 30px;
}

.feature-body h3,
.career-card h3 {
  font-family: var(--heading);
  font-size: 21px;
  font-weight: 500;
  margin: 10px 0;
}

.feature-body p,
.career-card p {
  font-size: 13px;
  color: var(--muted);
}

/* ACADEMY */

.academy-section {
  position: relative;
  overflow: hidden;
  background: #10271b;
  padding: 110px 10%;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  gap: 30px;
  align-items: center;
}

.academy-glow {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: rgba(114,205,65,.09);
  filter: blur(100px);
  right: 5%;
  top: 0;
  pointer-events: none;
}

.academy-content {
  position: relative;
  z-index: 2;
}

.academy-tag {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--green);
  letter-spacing: 3px;
  font-size: 11px;
  font-weight: 700;
  margin: 25px 0 15px;
}

.academy-content h2 {
  font-family: var(--heading);
  font-size: clamp(45px, 6vw, 70px);
  line-height: 1.08;
  letter-spacing: -2px;
}

.academy-content > p {
  max-width: 530px;
  color: #b6c5b8;
  font-size: 14px;
  margin: 23px 0;
}

.course-tags {
  display: flex;
  gap: 9px;
  flex-wrap: wrap;
  margin-bottom: 30px;
}

.course-tags span {
  border: 1px solid rgba(168,240,106,.28);
  border-radius: 30px;
  color: #dce9dc;
  font-size: 11px;
  padding: 7px 13px;
}

.academy-visual {
  position: relative;
  height: 410px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.academy-orbit {
  position: absolute;
  width: 320px;
  height: 320px;
  border: 1px solid rgba(168,240,106,.22);
  border-radius: 50%;
}

.orbit-two {
  width: 230px;
  height: 230px;
  border-style: dashed;
  animation: rotate 30s linear infinite;
}

.academy-center {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: var(--green);
  color: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  box-shadow: 0 0 70px rgba(168,240,106,.22);
}

.academy-center span {
  font-family: var(--heading);
  font-size: 54px;
  font-weight: 700;
  line-height: 1;
}

.academy-center small {
  font-size: 7px;
  letter-spacing: 1px;
  font-weight: 700;
}

.orbit-label {
  position: absolute;
  background: #193827;
  border: 1px solid rgba(168,240,106,.4);
  padding: 9px 14px;
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--green);
}

.label-ai {
  top: 45px;
  right: 10%;
}

.label-python {
  bottom: 60px;
  left: 4%;
}

.label-code {
  bottom: 70px;
  right: 0;
}

/* SUPPORT */

.support-section {
  text-align: center;
  background: var(--bg-light);
}

.support-section h2 {
  margin-top: 22px;
}

.support-logo {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  background: white;
  padding: 20px 35px;
  margin-top: 30px;
  border-radius: 5px;
}

.support-logo img {
  width: 125px;
  height: 90px;
  object-fit: contain;
}

.support-logo span {
  color: #21392b;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

/* CAREERS */

.careers-section {
  background: var(--bg);
}

.career-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.career-card {
  padding: 30px 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  transition: .3s;
}

.career-card:hover {
  border-color: var(--green);
  transform: translateY(-5px);
}

.career-icon {
  display: block;
  font-size: 28px;
  color: var(--green);
  margin-bottom: 22px;
}

.career-button {
  margin-top: 35px;
}

/* CONTACT */

.contact-section {
  padding: 100px 10%;
  background: #10271b;
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  margin-top: 30px;
  align-items: center;
}

.contact-layout h2 {
  font-family: var(--heading);
  font-size: clamp(43px, 6vw, 68px);
  line-height: 1.1;
  letter-spacing: -2px;
}

.contact-layout > div:first-child > p {
  color: var(--muted);
  font-size: 14px;
  margin-top: 20px;
}

.contact-details {
  border-left: 1px solid rgba(255,255,255,.15);
  padding-left: 40px;
}

.contact-details a {
  display: block;
  font-size: clamp(16px, 2vw, 22px);
  margin: 8px 0 25px;
  overflow-wrap: anywhere;
}

.contact-details a:hover {
  color: var(--green);
}

.contact-details p {
  color: var(--muted);
  margin-top: 5px;
}

/* FOOTER */

.footer {
  background: #040d09;
  padding: 55px 10% 25px;
}

.footer-brand {
  font-family: var(--heading);
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 3px;
}

.footer-brand span {
  color: var(--green);
}

.footer > p {
  color: var(--muted);
  font-size: 12px;
  margin-top: 5px;
}

.footer-links {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
  margin: 30px 0;
}

.footer-links a,
.footer-bottom {
  font-size: 11px;
  color: var(--muted);
}

.footer-links a:hover,
.footer-bottom a:hover {
  color: var(--green);
}

.footer-bottom {
  padding-top: 22px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  gap: 15px;
}

/* ANIMATIONS */

.reveal {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity .7s ease, transform .7s ease;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* RESPONSIVE */

@media (max-width: 950px) {
  .navbar {
    padding: 0 5%;
  }

  .nav-links {
    gap: 17px;
  }

  .section,
  .academy-section,
  .contact-section {
    padding-left: 6%;
    padding-right: 6%;
  }

  .hero {
    padding: 0 7%;
  }

  .hero-bottom {
    left: 7%;
    right: 7%;
  }

  .technology-grid,
  .career-grid {
    gap: 13px;
  }

  .academy-orbit {
    width: 270px;
    height: 270px;
  }
}

@media (max-width: 700px) {
  .navbar {
    height: 72px;
  }

  .menu-toggle {
    display: block;
  }

  .nav-links {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    background: #091a12;
    display: none;
    flex-direction: column;
    align-items: stretch;
    padding: 20px 7%;
    gap: 0;
    border-bottom: 1px solid var(--border);
  }

  .nav-links.open {
    display: flex;
  }

  .nav-links > a {
    padding: 13px 0;
  }

  .nav-links .nav-cta {
    text-align: center;
    margin-top: 10px;
  }

  .hero {
    min-height: 650px;
    height: calc(100svh - 72px);
    padding: 0 7%;
  }

  .hero h1 {
    font-size: clamp(43px, 11vw, 65px);
    letter-spacing: -2px;
  }

  .hero-content > p {
    font-size: 14px;
  }

  .hero-bottom {
    flex-wrap: wrap;
    font-size: 8px;
    gap: 12px;
    bottom: 20px;
  }

  .section {
    padding: 75px 7%;
  }

  .intro-layout,
  .academy-section,
  .contact-layout {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .intro-layout {
    margin-top: 22px;
  }

  .section-heading h2,
  .intro h2,
  .support-section h2 {
    font-size: 38px;
  }

  .technology-grid,
  .career-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .feature-image {
    height: 240px;
  }

  .academy-section {
    padding: 75px 7%;
  }

  .academy-visual {
    height: 330px;
  }

  .academy-orbit {
    width: 260px;
    height: 260px;
  }

  .orbit-two {
    width: 190px;
    height: 190px;
  }

  .academy-center {
    width: 125px;
    height: 125px;
  }

  .academy-center span {
    font-size: 45px;
  }

  .label-ai {
    right: 0;
  }

  .label-python {
    left: 0;
  }

  .label-code {
    right: 0;
  }

  .contact-section {
    padding: 75px 7%;
  }

  .contact-details {
    border-left: 0;
    border-top: 1px solid var(--border);
    padding: 25px 0 0;
  }

  .footer {
    padding: 45px 7% 22px;
  }

  .footer-bottom {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}
