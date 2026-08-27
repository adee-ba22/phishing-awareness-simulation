// PhishAware Lab - Interactive Phishing Awareness Engine

// Scenario Database
const scenarios = [
  {
    id: 1,
    difficulty: 'Medium',
    tag: 'EXTERNAL SENDER',
    avatar: 'IT',
    senderName: 'IT Support - Account Security',
    senderAddress: 'security-notice@support-alert-portal.example',
    subject: 'Immediate action required: account verification',
    type: 'phishing', // 'phishing' or 'safe'
    correctAction: 'phish',
    targetUrl: 'http://login.secure-account-verify-portal.net/auth?id=9201',
    headers: {
      displayName: 'IT Support - Account Security',
      from: 'security-notice@support-alert-portal.example',
      returnPath: 'bounce-handler@unknown-mailer-service.ru',
      ip: '198.51.100.42 (Untrusted Relay)',
      spf: 'FAIL',
      dkim: 'NONE',
      analysis: 'CRITICAL WARNING: Sender address domain does not match return path. SPF authentication failed. Originating IP belongs to an unverified external proxy.'
    },
    bodyHtml: `
      <p>Dear Valued User,</p>
      <p>We detected an unusual sign-in attempt on your account from an unrecognized device in <strong>Frankfurt, Germany</strong>. To prevent temporary account suspension, you must verify your identity within <strong>10 minutes</strong>.</p>
      <p>Click the button below to confirm your password and restore access:</p>
      <a href="http://login.secure-account-verify-portal.net/auth?id=9201" class="sim-link-btn sim-email-link" data-url="http://login.secure-account-verify-portal.net/auth?id=9201">Verify Account Now →</a>
      <p><small style="color:#64748b;">Notice: Failure to verify within 10 minutes will result in automated credential lock.</small></p>
    `,
    rationale: {
      phish: {
        title: 'Correct! Phishing Attempt Blocked 🛡️',
        status: 'good',
        text: 'You correctly identified this as a phishing attack. Critical indicators: 1) Artificial 10-minute deadline creating panic, 2) Link destination domain (secure-account-verify-portal.net) does not match corporate IT domain, 3) SPF header authentication failed.'
      },
      safe: {
        title: 'Security Warning! Credentials Compromised 🚨',
        status: 'bad',
        text: 'You opened the link. This was a phishing trap! The link directs to an unauthenticated external portal (secure-account-verify-portal.net). Always hover over links and inspect email headers before clicking.'
      },
      ignore: {
        title: 'Partially Safe, but Action Needed ⚠️',
        status: 'warning',
        text: 'Ignoring the email prevented credential theft, but failing to report it leaves your coworkers vulnerable. Always report suspicious emails to your Security Operations Center (SOC).'
      }
    }
  },
  {
    id: 2,
    difficulty: 'Hard',
    tag: 'SPEAR PHISHING',
    avatar: 'CEO',
    senderName: 'David Miller - Chief Executive Officer',
    senderAddress: 'ceo.david.miller.company@gmail.com',
    subject: 'URGENT: Executive Request for Client Gift Cards',
    type: 'phishing',
    correctAction: 'phish',
    targetUrl: 'http://giftcard-approval.external-pay-portal.org/request',
    headers: {
      displayName: 'David Miller - Chief Executive Officer',
      from: 'ceo.david.miller.company@gmail.com',
      returnPath: 'ceo.david.miller.company@gmail.com',
      ip: '209.85.220.41 (Google Webmail)',
      spf: 'PASS (for gmail.com)',
      dkim: 'PASS (via gmail.com)',
      analysis: 'SUSPICIOUS IMPERSONATION: While Gmail SPF/DKIM passed, corporate executives never use personal Gmail accounts for urgent corporate financial requests.'
    },
    bodyHtml: `
      <p>Hi,</p>
      <p>I am currently in an urgent board meeting and unable to take phone calls. I need you to process an emergency request for 5 Digital Apple Gift Cards ($200 each) for key client presentation rewards.</p>
      <p>Please purchase them immediately via our vendor portal link below and send the claim codes directly to my email address:</p>
      <a href="http://giftcard-approval.external-pay-portal.org/request" class="sim-link-btn sim-email-link" data-url="http://giftcard-approval.external-pay-portal.org/request">Access Gift Card Approval Portal →</a>
      <p>I rely on your prompt assistance on this confidential matter.</p>
      <p>Best regards,<br><strong>David Miller</strong><br><small style="color:#64748b;">Chief Executive Officer</small></p>
    `,
    rationale: {
      phish: {
        title: 'Excellent Catch! Spear Phishing Prevented 🛡️',
        status: 'good',
        text: 'Spot on! This is a classic Executive Impersonation (CEO Fraud) scam. Red flags: 1) Sender uses a public @gmail.com address rather than internal corporate domain, 2) Unusual request for gift cards, 3) Claiming to be "in a meeting" to discourage phone verification.'
      },
      safe: {
        title: 'Financial Scam Triggered! 🚨',
        status: 'bad',
        text: 'Proceeding with this request would cause financial loss. Executive impersonators frequently claim urgency and meeting unavailability to trick staff into purchasing gift cards or executing wire transfers.'
      },
      ignore: {
        title: 'Ignored, but Report to SOC ⚠️',
        status: 'warning',
        text: 'Ignoring prevents monetary loss, but executive impersonation attacks often target multiple staff members simultaneously. Reporting allows SOC to block the attacker.'
      }
    }
  },
  {
    id: 3,
    difficulty: 'Easy',
    tag: 'INTERNAL SYSTEM',
    avatar: 'SEC',
    senderName: 'SecOps Team',
    senderAddress: 'security@acme-corp.com',
    subject: 'Routine Maintenance: Quarterly Security Awareness Refresher',
    type: 'safe',
    correctAction: 'safe',
    targetUrl: 'https://learning.acme-corp.com/module-4',
    headers: {
      displayName: 'SecOps Team',
      from: 'security@acme-corp.com',
      returnPath: 'bounce@acme-corp.com',
      ip: '192.0.2.14 (Internal Mail Gateway)',
      spf: 'PASS (acme-corp.com)',
      dkim: 'PASS (acme-corp.com)',
      analysis: 'AUTHENTICATED MESSAGE: Valid SPF and DKIM signatures matching official internal domain acme-corp.com. Originates from internal mail gateway.'
    },
    bodyHtml: `
      <p>Hello Team,</p>
      <p>As part of our quarterly cybersecurity compliance program, all employees are requested to complete the 15-minute <em>Q3 Security Awareness Module</em> by the end of the month.</p>
      <p>You can complete the module at your convenience through our internal learning portal:</p>
      <a href="https://learning.acme-corp.com/module-4" class="sim-link-btn sim-email-link" data-url="https://learning.acme-corp.com/module-4">Open Learning Portal (learning.acme-corp.com) →</a>
      <p>Thank you for keeping our organization secure!</p>
      <p>Best regards,<br><strong>Acme Security Operations Team</strong></p>
    `,
    rationale: {
      phish: {
        title: 'False Positive Flagged ⚠️',
        status: 'warning',
        text: 'You reported a legitimate security communication. The email comes from official company domain (acme-corp.com), passes SPF/DKIM, contains no panicked deadline, and links to an authentic internal portal.'
      },
      safe: {
        title: 'Correct! Authentic Message Identified 🛡️',
        status: 'good',
        text: 'Great job! This is a legitimate notification. Key indicators: 1) Matches corporate domain acme-corp.com, 2) SPF/DKIM headers pass, 3) Reasonable timeframe provided without high-pressure scare tactics.'
      },
      ignore: {
        title: 'Missed Important Training ⚠️',
        status: 'warning',
        text: 'Ignoring authentic security communications can lead to missed compliance deadlines. Always check domain authenticity before deciding to ignore routine work requests.'
      }
    }
  },
  {
    id: 4,
    difficulty: 'Medium',
    tag: 'CREDENTIAL TRAP',
    avatar: 'HR',
    senderName: 'HR Portal',
    senderAddress: 'noreply@hr-payroll-portal-acme.com',
    subject: 'New Confidential Document Shared: Q3 Payroll Bonus Breakdown',
    type: 'phishing',
    correctAction: 'phish',
    targetUrl: 'http://auth-login.document-share-cloud.net/view?doc=9402',
    headers: {
      displayName: 'HR Portal',
      from: 'noreply@hr-payroll-portal-acme.com',
      returnPath: 'service@document-share-cloud.net',
      ip: '198.51.100.89 (Third Party Web Hosting)',
      spf: 'PASS',
      dkim: 'NONE',
      analysis: 'TYPOSQUATTING ALERT: Domain hr-payroll-portal-acme.com is an externally registered domain mimicking acme-corp.com. Return path points to unrelated cloud service.'
    },
    bodyHtml: `
      <p>Hello,</p>
      <p>A new confidential document has been shared with you on the HR Portal:</p>
      <p><strong>Document:</strong> <code>Q3_Payroll_Bonus_Structure_Confidential.pdf</code></p>
      <p>Click below to sign in with your corporate SSO credentials to view the document:</p>
      <a href="http://auth-login.document-share-cloud.net/view?doc=9402" class="sim-link-btn sim-email-link" data-url="http://auth-login.document-share-cloud.net/view?doc=9402">View Shared HR Document →</a>
      <p><small style="color:#64748b;">Link expires in 24 hours.</small></p>
    `,
    rationale: {
      phish: {
        title: 'Spot On! Credential Harvester Blocked 🛡️',
        status: 'good',
        text: 'You successfully spotted the phishing attempt! Red flags: 1) Typosquatted sender domain (hr-payroll-portal-acme.com vs official acme-corp.com), 2) Target link leads to document-share-cloud.net, a fake login page.'
      },
      safe: {
        title: 'Credentials Stolen! 🚨',
        status: 'bad',
        text: 'Opening this link leads to a fake login page designed to capture your username and password. Always verify the domain name in the address bar before entering credentials.'
      },
      ignore: {
        title: 'Ignored, but Report to SOC ⚠️',
        status: 'warning',
        text: 'Ignoring prevents your credentials from being stolen, but reporting typosquatted domains allows security teams to issue domain takedown requests.'
      }
    }
  },
  {
    id: 5,
    difficulty: 'Hard',
    tag: 'OAUTH CONSENT TRAP',
    avatar: 'IT',
    senderName: 'IT Helpdesk Support',
    senderAddress: 'support@acme-corp.org',
    subject: 'Action Required: Re-authenticate Single Sign-On (SSO)',
    type: 'phishing',
    correctAction: 'phish',
    targetUrl: 'http://oauth.sso-acme-corp-login.com/redirect',
    headers: {
      displayName: 'IT Helpdesk Support',
      from: 'support@acme-corp.org',
      returnPath: 'admin@sso-acme-corp-login.com',
      ip: '203.0.113.77 (Unverified Host)',
      spf: 'FAIL',
      dkim: 'NONE',
      analysis: 'TLD MISMATCH & DECEPTIVE SUBDOMAIN: Official company uses acme-corp.com, but sender uses acme-corp.org. Target domain uses subdomain trickery (sso-acme-corp-login.com).'
    },
    bodyHtml: `
      <p>Dear Employee,</p>
      <p>Our IT Operations team upgraded our Single Sign-On (SSO) authentication cluster to support enhanced multi-factor authorization.</p>
      <p>To ensure uninterrupted access to internal email, cloud storage, and HR tools, please re-authenticate your SSO profile:</p>
      <a href="http://oauth.sso-acme-corp-login.com/redirect" class="sim-link-btn sim-email-link" data-url="http://oauth.sso-acme-corp-login.com/redirect">Re-authenticate Corporate SSO Account →</a>
      <p>Thank you for your cooperation.<br><strong>IT Operations & Helpdesk</strong></p>
    `,
    rationale: {
      phish: {
        title: 'Master Class Detection! 🛡️',
        status: 'good',
        text: 'Outstanding work! This sophisticated attack uses Top-Level Domain (TLD) spoofing (acme-corp.org instead of acme-corp.com) and deceptive subdomains (sso-acme-corp-login.com). SPF authentication failed.'
      },
      safe: {
        title: 'SSO Token Hijacked! 🚨',
        status: 'bad',
        text: 'You fell for a deceptive subdomain trick! The actual domain is sso-acme-corp-login.com, not acme-corp.com. Malicious OAuth prompts can grant attackers full persistent access to your cloud account.'
      },
      ignore: {
        title: 'Ignored, but Report immediately ⚠️',
        status: 'warning',
        text: 'Ignoring avoids account compromise, but reporting TLD spoofing attacks is vital so SOC can block the spoofed domain across corporate firewalls.'
      }
    }
  }
];

// App State
let currentScenarioIndex = 0;
let userResults = {}; // { scenarioId: { choice, isCorrect, points } }

// DOM Elements
const emailAvatar = document.getElementById('email-avatar');
const emailSenderName = document.getElementById('email-sender-name');
const emailSenderAddress = document.getElementById('email-sender-address');
const emailTag = document.getElementById('email-tag');
const emailSubject = document.getElementById('email-subject');
const emailBodyContent = document.getElementById('email-body-content');
const hoverUrlText = document.getElementById('hover-url-text');
const scenarioCounter = document.getElementById('scenario-counter');
const scenarioDifficulty = document.getElementById('scenario-difficulty');
const prevScenarioBtn = document.getElementById('prev-scenario-btn');
const nextScenarioBtn = document.getElementById('next-scenario-btn');
const choiceButtons = document.querySelectorAll('.choice-btn');
const feedbackBox = document.getElementById('feedback-box');
const continueNextBtn = document.getElementById('continue-next-btn');
const resetScenarioBtn = document.getElementById('reset-scenario-btn');
const resetAllSimBtn = document.getElementById('reset-all-sim-btn');

// Header Modal Elements
const inspectHeadersBtn = document.getElementById('inspect-headers-btn');
const headerModal = document.getElementById('header-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const hdrDisplayName = document.getElementById('hdr-display-name');
const hdrFrom = document.getElementById('hdr-from');
const hdrReturnPath = document.getElementById('hdr-return-path');
const hdrIp = document.getElementById('hdr-ip');
const hdrSpf = document.getElementById('hdr-spf');
const hdrDkim = document.getElementById('hdr-dkim');
const hdrAnalysisAlert = document.getElementById('hdr-analysis-alert');

// Trap Modal Elements
const trapModal = document.getElementById('trap-modal');
const closeTrapBtn = document.getElementById('close-trap-btn');
const trapGotItBtn = document.getElementById('trap-got-it-btn');
const trapUrlCode = document.getElementById('trap-url-code');

// Mobile Nav Toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

// Initialize Simulation
function initSimulation() {
  currentScenarioIndex = 0;
  userResults = {};
  renderScenario(currentScenarioIndex);
  updateDashboard();
}

// Render Scenario UI
function renderScenario(index) {
  const sc = scenarios[index];

  // Update Metadata
  scenarioCounter.textContent = `Scenario ${index + 1} of ${scenarios.length}`;
  scenarioDifficulty.textContent = sc.difficulty;
  emailAvatar.textContent = sc.avatar;
  emailSenderName.textContent = sc.senderName;
  emailSenderAddress.textContent = sc.senderAddress;
  emailTag.textContent = sc.tag;
  emailSubject.textContent = sc.subject;
  emailBodyContent.innerHTML = sc.bodyHtml;

  // Reset Hover URL Box
  hoverUrlText.textContent = 'Hover over any link in the email to inspect URL';

  // Navigation Buttons State
  prevScenarioBtn.disabled = index === 0;
  nextScenarioBtn.disabled = index === scenarios.length - 1;

  // Check if scenario was previously answered
  const previousResult = userResults[sc.id];

  if (previousResult) {
    // Disable Choice Buttons and display recorded feedback
    setChoiceButtonsDisabled(true);
    showFeedback(sc, previousResult.choice);
    continueNextBtn.disabled = false;
  } else {
    // Reset to initial state
    setChoiceButtonsDisabled(false);
    resetFeedbackBox();
    continueNextBtn.disabled = true;
  }

  // Attach hover and click listeners to simulated links in the email body
  const links = emailBodyContent.querySelectorAll('.sim-email-link');
  links.forEach(link => {
    const url = link.getAttribute('data-url') || link.href;

    link.addEventListener('mouseenter', () => {
      hoverUrlText.textContent = url;
      hoverUrlText.style.color = '#fbbf24';
    });

    link.addEventListener('mouseleave', () => {
      hoverUrlText.textContent = 'Hover over any link in the email to inspect URL';
      hoverUrlText.style.color = 'inherit';
    });

    link.addEventListener('click', (e) => {
      e.preventDefault();
      // Record user choice as 'safe' (proceed/open link)
      if (!userResults[sc.id]) {
        handleChoice('safe');
      }
      // Trigger trap or safe portal modal based on scenario type
      if (sc.type === 'phishing') {
        triggerTrapModal(url, true);
      } else {
        triggerSafeModal(url);
      }
    });
  });
}

// Set Choice Buttons Disabled / Enabled
function setChoiceButtonsDisabled(disabled) {
  choiceButtons.forEach(btn => {
    btn.disabled = disabled;
  });
}

// Reset Feedback Box
function resetFeedbackBox() {
  feedbackBox.className = 'feedback-box neutral';
  feedbackBox.innerHTML = `
    <div class="feedback-icon">💡</div>
    <div class="feedback-content">
      <h4>Awaiting Your Decision</h4>
      <p>Examine the sender address, hover over links, or inspect headers to determine if this message is safe or fraudulent.</p>
    </div>
  `;
}

// Display Decision Feedback
function showFeedback(sc, choice) {
  const rat = sc.rationale[choice];
  let icon = '💡';
  if (rat.status === 'good') icon = '🛡️';
  if (rat.status === 'bad') icon = '🚨';
  if (rat.status === 'warning') icon = '⚠️';

  feedbackBox.className = `feedback-box ${rat.status}`;
  feedbackBox.innerHTML = `
    <div class="feedback-icon">${icon}</div>
    <div class="feedback-content">
      <h4>${rat.title}</h4>
      <p>${rat.text}</p>
    </div>
  `;
}

// Handle User Choice Selection
function handleChoice(choice) {
  const sc = scenarios[currentScenarioIndex];
  
  let isCorrect = choice === sc.correctAction;
  let points = 0;

  if (choice === sc.correctAction) {
    points = 100;
  } else if (sc.type === 'phishing' && choice === 'ignore') {
    points = 50; // Partial score for avoiding link
  } else {
    points = 0;
  }

  // Save result
  userResults[sc.id] = {
    choice: choice,
    isCorrect: isCorrect,
    points: points,
    type: sc.type,
    subject: sc.subject
  };

  setChoiceButtonsDisabled(true);
  showFeedback(sc, choice);
  continueNextBtn.disabled = false;

  updateDashboard();
}

// Update Performance Dashboard
function updateDashboard() {
  const scoreNumber = document.getElementById('score-number');
  const resultRatingTitle = document.getElementById('result-rating-title');
  const resultRatingDesc = document.getElementById('result-rating-desc');
  const scoreProgressFill = document.getElementById('score-progress-fill');
  const breakdownList = document.getElementById('scenario-breakdown-list');

  const completedIds = Object.keys(userResults);

  if (completedIds.length === 0) {
    scoreNumber.textContent = '0';
    resultRatingTitle.textContent = 'Simulation Not Started';
    resultRatingDesc.textContent = 'Complete the scenarios in the Simulation Lab to generate your awareness score.';
    scoreProgressFill.style.width = '0%';
    breakdownList.innerHTML = '<li class="empty-state">No scenarios completed yet.</li>';
    return;
  }

  // Calculate Total Score
  let totalPoints = 0;
  completedIds.forEach(id => {
    totalPoints += userResults[id].points;
  });

  const avgScore = Math.round(totalPoints / scenarios.length); // Out of 100 total
  scoreNumber.textContent = avgScore;
  scoreProgressFill.style.width = `${avgScore}%`;

  // Determine Title & Rating
  if (avgScore >= 85) {
    resultRatingTitle.textContent = '🛡️ Cyber Security Champion';
    resultRatingDesc.textContent = 'Outstanding security awareness! You identified spoofed senders, domain mismatches, and header anomalies with high accuracy.';
  } else if (avgScore >= 60) {
    resultRatingTitle.textContent = '👁️ Vigilant User';
    resultRatingDesc.textContent = 'Good awareness overall. Remember to report phishing emails rather than just ignoring them to help protect your team.';
  } else if (avgScore >= 35) {
    resultRatingTitle.textContent = '⚠️ Security Apprentice';
    resultRatingDesc.textContent = 'Some phishing cues were missed. Pay extra attention to urgency scare tactics and always hover over links before clicking.';
  } else {
    resultRatingTitle.textContent = '🚨 High Risk Profile';
    resultRatingDesc.textContent = 'Multiple phishing traps were triggered! Review the Defensive Playbook below and practice inspectable header verification.';
  }

  // Render Breakdown List
  breakdownList.innerHTML = '';
  scenarios.forEach((sc, idx) => {
    const res = userResults[sc.id];
    const li = document.createElement('li');

    if (res) {
      let badgeClass = 'status-fail';
      let badgeText = 'FAIL (0pts)';

      if (res.points === 100) {
        badgeClass = 'status-pass';
        badgeText = 'PASS (100pts)';
      } else if (res.points === 50) {
        badgeClass = 'status-partial';
        badgeText = 'PARTIAL (50pts)';
      }

      li.innerHTML = `
        <span><strong>Scenario ${idx + 1}:</strong> ${sc.subject.substring(0, 32)}...</span>
        <span class="status-badge-sm ${badgeClass}">${badgeText}</span>
      `;
    } else {
      li.innerHTML = `
        <span style="opacity:0.5;"><strong>Scenario ${idx + 1}:</strong> Pending...</span>
        <span class="status-badge-sm" style="background:#16202c; color:#64748b;">UNATTEMPTED</span>
      `;
    }

    breakdownList.appendChild(li);
  });
}

// Trigger Header Inspection Modal
function openHeaderModal() {
  const sc = scenarios[currentScenarioIndex];
  const h = sc.headers;

  hdrDisplayName.textContent = h.displayName;
  hdrFrom.textContent = h.from;
  hdrReturnPath.textContent = h.returnPath;
  hdrIp.textContent = h.ip;
  hdrSpf.textContent = h.spf;
  hdrDkim.textContent = h.dkim;

  if (h.spf === 'FAIL' || h.analysis.includes('WARNING') || h.analysis.includes('ALERT') || h.analysis.includes('IMPERSONATION')) {
    hdrAnalysisAlert.className = 'header-analysis-alert alert-danger';
  } else {
    hdrAnalysisAlert.className = 'header-analysis-alert alert-safe';
  }
  hdrAnalysisAlert.textContent = h.analysis;

  headerModal.classList.remove('hidden');
}

// Trigger Trap Modal for Phishing Links
function triggerTrapModal(url) {
  const trapTitle = trapModal.querySelector('h3');
  const trapHeader = trapModal.querySelector('.modal-header');
  const trapDesc = trapModal.querySelector('.modal-body p');
  
  if (trapTitle) trapTitle.textContent = '🚨 SIMULATED PHISHING TRAP TRIGGERED';
  if (trapHeader) {
    trapHeader.style.background = 'var(--red-dark)';
    trapHeader.style.color = 'var(--red)';
  }
  if (trapDesc) {
    trapDesc.textContent = 'In a real attack scenario, clicking this link would have directed you to a malicious phishing landing page designed to harvest your credentials.';
  }

  trapUrlCode.textContent = url;
  trapModal.classList.remove('hidden');
}

// Trigger Safe Portal Confirmation Modal for Authentic Links
function triggerSafeModal(url) {
  const trapTitle = trapModal.querySelector('h3');
  const trapHeader = trapModal.querySelector('.modal-header');
  const trapDesc = trapModal.querySelector('.modal-body p');

  if (trapTitle) trapTitle.textContent = '✅ AUTHENTIC PORTAL VERIFIED';
  if (trapHeader) {
    trapHeader.style.background = 'var(--mint-dark)';
    trapHeader.style.color = 'var(--mint)';
  }
  if (trapDesc) {
    trapDesc.textContent = 'This link leads to an authentic internal corporate domain. Opening it is safe and expected for this routine notification.';
  }

  trapUrlCode.textContent = url;
  trapModal.classList.remove('hidden');
}

// Event Listeners
choiceButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const choice = btn.getAttribute('data-choice');
    handleChoice(choice);
  });
});

prevScenarioBtn.addEventListener('click', () => {
  if (currentScenarioIndex > 0) {
    currentScenarioIndex--;
    renderScenario(currentScenarioIndex);
  }
});

nextScenarioBtn.addEventListener('click', () => {
  if (currentScenarioIndex < scenarios.length - 1) {
    currentScenarioIndex++;
    renderScenario(currentScenarioIndex);
  }
});

continueNextBtn.addEventListener('click', () => {
  if (currentScenarioIndex < scenarios.length - 1) {
    currentScenarioIndex++;
    renderScenario(currentScenarioIndex);
  } else {
    // Jump smoothly to results on final scenario completion
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
  }
});

resetScenarioBtn.addEventListener('click', () => {
  const sc = scenarios[currentScenarioIndex];
  delete userResults[sc.id];
  renderScenario(currentScenarioIndex);
  updateDashboard();
});

resetAllSimBtn.addEventListener('click', () => {
  initSimulation();
  document.getElementById('simulation').scrollIntoView({ behavior: 'smooth' });
});

inspectHeadersBtn.addEventListener('click', openHeaderModal);
closeModalBtn.addEventListener('click', () => headerModal.classList.add('hidden'));
closeTrapBtn.addEventListener('click', () => trapModal.classList.add('hidden'));
trapGotItBtn.addEventListener('click', () => trapModal.classList.add('hidden'));

// Close modals when clicking overlay outside
window.addEventListener('click', (e) => {
  if (e.target === headerModal) headerModal.classList.add('hidden');
  if (e.target === trapModal) trapModal.classList.add('hidden');
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', initSimulation);
