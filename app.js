// OWASP Top 10 Interactive Learning Application

// Application data
const owaspData = {
  "owaspTop10": [
    {
      "id": "A01",
      "rank": 1,
      "title": "Broken Access Control",
      "description": "Access control enforces policy such that users cannot act outside of their intended permissions. Failures typically lead to unauthorized information disclosure, modification, or destruction of all data or performing a business function outside the user's limits.",
      "examples": ["Horizontal privilege escalation", "Vertical privilege escalation", "IDOR (Insecure Direct Object References)", "Missing access controls on API endpoints"],
      "impact": "High",
      "prevalence": "Common",
      "mitigation": ["Implement proper authorization checks", "Use least privilege principle", "Deny by default", "Rate limit API calls", "Log access control failures"]
    },
    {
      "id": "A02", 
      "rank": 2,
      "title": "Cryptographic Failures",
      "description": "Previously known as Sensitive Data Exposure, this focuses on failures related to cryptography which often leads to sensitive data exposure or system compromise.",
      "examples": ["Weak encryption algorithms", "Default keys", "Unencrypted sensitive data", "Weak random number generation", "Improper certificate validation"],
      "impact": "High",
      "prevalence": "Common", 
      "mitigation": ["Use strong encryption algorithms", "Proper key management", "Encrypt data at rest and in transit", "Use secure random number generators", "Implement proper certificate validation"]
    },
    {
      "id": "A03",
      "rank": 3, 
      "title": "Injection",
      "description": "Injection flaws occur when untrusted data is sent to an interpreter as part of a command or query. The attacker's hostile data can trick the interpreter into executing unintended commands.",
      "examples": ["SQL Injection", "NoSQL Injection", "OS Command Injection", "LDAP Injection", "Cross-site Scripting (XSS)"],
      "impact": "High",
      "prevalence": "Common",
      "mitigation": ["Use parameterized queries", "Input validation", "Output encoding", "Use safe APIs", "Apply principle of least privilege"]
    },
    {
      "id": "A04",
      "rank": 4,
      "title": "Insecure Design", 
      "description": "A new category focusing on risks related to design flaws. Insecure design represents missing or ineffective control design patterns, not poor implementation.",
      "examples": ["Missing security controls", "Insufficient threat modeling", "Insecure design patterns", "Missing security by design principles"],
      "impact": "Medium-High",
      "prevalence": "Medium",
      "mitigation": ["Secure development lifecycle", "Threat modeling", "Secure design patterns", "Security requirements", "Defense in depth"]
    },
    {
      "id": "A05",
      "rank": 5,
      "title": "Security Misconfiguration",
      "description": "Security misconfiguration is the most common vulnerability, often resulting from insecure default configurations, incomplete configurations, or misconfigured HTTP headers.",
      "examples": ["Default accounts and passwords", "Unnecessary features enabled", "Missing security headers", "Verbose error messages", "Outdated software"],
      "impact": "Medium",
      "prevalence": "Very Common",
      "mitigation": ["Harden configurations", "Remove unnecessary features", "Implement security headers", "Keep software updated", "Regular security reviews"]
    },
    {
      "id": "A06",
      "rank": 6,
      "title": "Vulnerable and Outdated Components",
      "description": "Components run with the same privileges as the application itself, so flaws in any component can result in serious impact. Such flaws may be accidental or intentional.",
      "examples": ["Known vulnerable libraries", "Outdated frameworks", "Unsupported components", "Missing security patches"],
      "impact": "Medium-High", 
      "prevalence": "Common",
      "mitigation": ["Inventory components", "Monitor for vulnerabilities", "Regular updates", "Remove unused components", "Use trusted sources"]
    },
    {
      "id": "A07",
      "rank": 7,
      "title": "Identification and Authentication Failures",
      "description": "Previously known as Broken Authentication, this category includes confirmation of user identity, authentication, and session management failures.",
      "examples": ["Weak passwords", "Session fixation", "Session hijacking", "Missing MFA", "Credential stuffing"],
      "impact": "High",
      "prevalence": "Common",
      "mitigation": ["Strong authentication", "Multi-factor authentication", "Secure session management", "Password policies", "Account lockout policies"]
    },
    {
      "id": "A08",
      "rank": 8,
      "title": "Software and Data Integrity Failures",
      "description": "A new category focusing on making assumptions related to software updates, critical data, and CI/CD pipelines without verifying integrity.",
      "examples": ["Unsigned software updates", "Insecure CI/CD pipelines", "Auto-update without integrity verification", "Insecure deserialization"],
      "impact": "Medium-High",
      "prevalence": "Medium", 
      "mitigation": ["Digital signatures", "Secure CI/CD pipelines", "Integrity checks", "Trusted repositories", "Code signing"]
    },
    {
      "id": "A09",
      "rank": 9,
      "title": "Security Logging and Monitoring Failures",
      "description": "This category helps detect, escalate, and respond to active breaches. Without logging and monitoring, breaches cannot be detected.",
      "examples": ["Missing audit logs", "Inadequate log monitoring", "Poor incident response", "Logs not protected", "Insufficient alerting"],
      "impact": "Medium",
      "prevalence": "Common",
      "mitigation": ["Comprehensive logging", "Real-time monitoring", "Incident response plans", "Log protection", "Regular log analysis"]
    },
    {
      "id": "A10",
      "rank": 10,
      "title": "Server-Side Request Forgery (SSRF)",
      "description": "SSRF flaws occur when a web application fetches remote resources without validating the user-supplied URL, allowing attackers to coerce the application to send crafted requests.",
      "examples": ["Internal service access", "Cloud metadata access", "Port scanning", "Local file access", "Bypass firewalls"],
      "impact": "Medium-High", 
      "prevalence": "Medium",
      "mitigation": ["URL validation", "Network segmentation", "Deny by default", "Input sanitization", "Response validation"]
    }
  ],
  "securityTerms": {
    "XSS": "Cross-Site Scripting - Injection of malicious scripts into web pages",
    "SQLi": "SQL Injection - Insertion of malicious SQL code into application queries", 
    "CSRF": "Cross-Site Request Forgery - Forced execution of unwanted actions on authenticated users",
    "IDOR": "Insecure Direct Object Reference - Direct access to objects based on user input",
    "MFA": "Multi-Factor Authentication - Authentication using multiple verification methods",
    "SSRF": "Server-Side Request Forgery - Coercing server to make unintended requests"
  }
};

// Application state
let currentSection = 'home';
let currentVulnerability = null;
let completedVulnerabilities = new Set();

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing OWASP Top 10 application...');
  initializeNavigation();
  initializeVulnerabilities();
  initializeSandbox();
  initializeResources();
  initializeModal();
  updateProgress();
});

// Navigation functionality
function initializeNavigation() {
  console.log('Setting up navigation...');
  
  // Navigation menu items
  const navItems = document.querySelectorAll('.nav__item');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.dataset.section;
      console.log('Nav clicked:', section);
      if (section) {
        navigateToSection(section);
      }
    });
  });
  
  // Hero action buttons
  const heroButtons = document.querySelectorAll('.hero__actions [data-section]');
  heroButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.dataset.section;
      console.log('Hero button clicked:', section);
      if (section) {
        navigateToSection(section);
      }
    });
  });
}

function navigateToSection(section) {
  console.log('Navigating to:', section);
  
  // Hide all sections
  document.querySelectorAll('.section').forEach(s => {
    s.classList.remove('section--active');
  });
  
  // Show target section
  const targetSection = document.getElementById(section);
  if (targetSection) {
    targetSection.classList.add('section--active');
  } else {
    console.error('Section not found:', section);
    return;
  }
  
  // Update navigation
  document.querySelectorAll('.nav__item').forEach(item => {
    item.classList.remove('nav__item--active');
    if (item.dataset.section === section) {
      item.classList.add('nav__item--active');
    }
  });
  
  currentSection = section;
}

// Vulnerability functionality
function initializeVulnerabilities() {
  console.log('Setting up vulnerabilities...');
  renderVulnerabilityGrid();
}

function renderVulnerabilityGrid() {
  const grid = document.getElementById('vulnerabilityGrid');
  if (!grid) {
    console.error('Vulnerability grid container not found');
    return;
  }
  
  grid.innerHTML = owaspData.owaspTop10.map(vuln => `
    <div class="vulnerability-card" data-vulnerability="${vuln.id}">
      <div class="vulnerability-card__rank">${vuln.id}</div>
      <h3 class="vulnerability-card__title">${vuln.title}</h3>
      <p class="vulnerability-card__description">${vuln.description}</p>
      <div class="vulnerability-card__meta">
        <span class="vulnerability-card__badge badge--${vuln.impact.toLowerCase().replace('-', '').replace(' ', '')}">${vuln.impact} Impact</span>
        <span class="vulnerability-card__badge badge--${vuln.prevalence.toLowerCase().replace(' ', '')}">${vuln.prevalence}</span>
      </div>
    </div>
  `).join('');
  
  // Add click handlers
  grid.addEventListener('click', function(e) {
    const card = e.target.closest('.vulnerability-card');
    if (card) {
      const vulnId = card.dataset.vulnerability;
      console.log('Vulnerability card clicked:', vulnId);
      showVulnerabilityDetail(vulnId);
    }
  });
}

function showVulnerabilityDetail(vulnId) {
  const vuln = owaspData.owaspTop10.find(v => v.id === vulnId);
  if (!vuln) return;
  
  currentVulnerability = vuln;
  
  const detailContainer = document.getElementById('vulnerabilityDetail');
  detailContainer.innerHTML = `
    <div class="vulnerability-detail__header">
      <h1>${vuln.id}: ${vuln.title}</h1>
      <p>${vuln.description}</p>
      <span class="vulnerability-card__badge badge--${vuln.impact.toLowerCase().replace('-', '').replace(' ', '')}">${vuln.impact} Impact</span>
    </div>
    
    <div class="vulnerability-detail__nav">
      <button class="btn btn--outline" onclick="navigateToSection('vulnerabilities')">← Back to List</button>
      <button class="btn btn--primary" onclick="markAsCompleted('${vuln.id}')">Mark as Completed</button>
    </div>
    
    <div class="vulnerability-detail__content">
      <div class="demo-section">
        <h3>Interactive Demonstration</h3>
        <div id="demo-${vuln.id}">
          ${generateDemo(vuln)}
        </div>
      </div>
      
      <div class="demo-section">
        <h3>Common Attack Vectors</h3>
        <ul>
          ${vuln.examples.map(ex => `<li>${ex}</li>`).join('')}
        </ul>
      </div>
      
      <div class="demo-section">
        <h3>Mitigation Strategies</h3>
        <ul>
          ${vuln.mitigation.map(mit => `<li>${mit}</li>`).join('')}
        </ul>
      </div>
      
      <div class="demo-section">
        <h3>Code Examples</h3>
        ${generateCodeExamples(vuln)}
      </div>
    </div>
  `;
  
  navigateToSection('vulnerability-detail');
}

function generateDemo(vuln) {
  switch(vuln.id) {
    case 'A01':
      return generateAccessControlDemo();
    case 'A02':
      return generateCryptoDemo();
    case 'A03':
      return generateInjectionDemo();
    case 'A04':
      return generateInsecureDesignDemo();
    case 'A05':
      return generateMisconfigurationDemo();
    case 'A06':
      return generateOutdatedComponentsDemo();
    case 'A07':
      return generateAuthenticationDemo();
    case 'A08':
      return generateIntegrityDemo();
    case 'A09':
      return generateLoggingDemo();
    case 'A10':
      return generateSSRFDemo();
    default:
      return '<p>Demo not available for this vulnerability.</p>';
  }
}

function generateAccessControlDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">User ID:</label>
        <input type="text" class="form-control" id="userId" value="123" placeholder="Enter user ID">
      </div>
      <div class="form-group">
        <label class="form-label">Action:</label>
        <select class="form-control" id="userAction">
          <option value="view">View Profile</option>
          <option value="edit">Edit Profile</option>
          <option value="delete">Delete User</option>
          <option value="admin">Admin Panel</option>
        </select>
      </div>
      <button class="btn btn--primary" onclick="testAccessControl()">Test Access</button>
    </div>
    <div class="demo-results" id="accessResults">
      <p>Click "Test Access" to simulate access control bypass attempts.</p>
    </div>
  `;
}

function generateInjectionDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">Username:</label>
        <input type="text" class="form-control" id="loginUsername" placeholder="Enter username (try: admin)">
      </div>
      <div class="form-group">
        <label class="form-label">Password:</label>
        <input type="text" class="form-control" id="loginPassword" placeholder="Enter password (try: ' OR '1'='1)">
      </div>
      <button class="btn btn--primary" onclick="testSQLInjection()">Login</button>
    </div>
    <div class="demo-results" id="sqlResults">
      <p>Try SQL injection payloads like: ' OR '1'='1 -- </p>
    </div>
  `;
}

function generateCryptoDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">Sensitive Data:</label>
        <input type="text" class="form-control" id="sensitiveData" value="credit_card_1234567890123456" placeholder="Enter sensitive data">
      </div>
      <div class="form-group">
        <label class="form-label">Encryption Method:</label>
        <select class="form-control" id="encryptionMethod">
          <option value="none">No Encryption (Vulnerable)</option>
          <option value="md5">MD5 Hash (Weak)</option>
          <option value="aes">AES-256 (Secure)</option>
        </select>
      </div>
      <button class="btn btn--primary" onclick="testCrypto()">Encrypt Data</button>
    </div>
    <div class="demo-results" id="cryptoResults">
      <p>Select an encryption method and test data protection.</p>
    </div>
  `;
}

function generateSSRFDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">URL to Fetch:</label>
        <input type="text" class="form-control" id="fetchUrl" value="http://httpbin.org/json" placeholder="Enter URL">
      </div>
      <div class="form-group">
        <label class="form-label">Try these payloads:</label>
        <div class="payload-examples" style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px;">
          <button class="btn btn--sm btn--outline" onclick="setPayload('http://localhost:8080/admin')">Internal Admin</button>
          <button class="btn btn--sm btn--outline" onclick="setPayload('file:///etc/passwd')">File Access</button>
          <button class="btn btn--sm btn--outline" onclick="setPayload('http://169.254.169.254/metadata')">Cloud Metadata</button>
        </div>
      </div>
      <button class="btn btn--primary" onclick="testSSRF()">Fetch URL</button>
    </div>
    <div class="demo-results" id="ssrfResults">
      <p>Test SSRF payloads to see how the server responds.</p>
    </div>
  `;
}

function generateMisconfigurationDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">Check Configuration:</label>
        <select class="form-control" id="configCheck">
          <option value="headers">Security Headers</option>
          <option value="defaults">Default Credentials</option>
          <option value="errors">Error Messages</option>
          <option value="features">Unnecessary Features</option>
        </select>
      </div>
      <button class="btn btn--primary" onclick="testMisconfig()">Check Configuration</button>
    </div>
    <div class="demo-results" id="misconfigResults">
      <p>Select a configuration aspect to analyze.</p>
    </div>
  `;
}

function generateInsecureDesignDemo() {
  return `
    <div class="demo-controls">
      <p>This vulnerability focuses on design flaws rather than implementation bugs.</p>
      <div class="form-group">
        <label class="form-label">Design Pattern:</label>
        <select class="form-control" id="designPattern">
          <option value="no-limits">No Rate Limiting</option>
          <option value="weak-recovery">Weak Password Recovery</option>
          <option value="no-verification">No Account Verification</option>
        </select>
      </div>
      <button class="btn btn--primary" onclick="testDesign()">Analyze Design</button>
    </div>
    <div class="demo-results" id="designResults">
      <p>Analyze common insecure design patterns.</p>
    </div>
  `;
}

function generateOutdatedComponentsDemo() {
  return `
    <div class="demo-controls">
      <p>Simulate scanning for vulnerable components:</p>
      <button class="btn btn--primary" onclick="scanComponents()">Scan Components</button>
    </div>
    <div class="demo-results" id="componentResults">
      <p>Click "Scan Components" to simulate vulnerability scanning.</p>
    </div>
  `;
}

function generateAuthenticationDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">Attack Type:</label>
        <select class="form-control" id="authAttack">
          <option value="brute">Brute Force</option>
          <option value="session">Session Hijacking</option>
          <option value="credential">Credential Stuffing</option>
        </select>
      </div>
      <button class="btn btn--primary" onclick="testAuth()">Test Attack</button>
    </div>
    <div class="demo-results" id="authResults">
      <p>Select an attack type to simulate authentication failures.</p>
    </div>
  `;
}

function generateIntegrityDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">Software Update:</label>
        <input type="text" class="form-control" id="updateUrl" value="http://updates.example.com/app.zip" placeholder="Update URL">
      </div>
      <div class="form-group">
        <label class="form-label">Verification:</label>
        <select class="form-control" id="verification">
          <option value="none">No Verification</option>
          <option value="checksum">Checksum Only</option>
          <option value="signature">Digital Signature</option>
        </select>
      </div>
      <button class="btn btn--primary" onclick="testIntegrity()">Test Update</button>
    </div>
    <div class="demo-results" id="integrityResults">
      <p>Test software update integrity verification.</p>
    </div>
  `;
}

function generateLoggingDemo() {
  return `
    <div class="demo-controls">
      <div class="form-group">
        <label class="form-label">Event Type:</label>
        <select class="form-control" id="eventType">
          <option value="login">Login Attempt</option>
          <option value="access">Access Violation</option>
          <option value="error">System Error</option>
        </select>
      </div>
      <button class="btn btn--primary" onclick="testLogging()">Generate Event</button>
      <button class="btn btn--outline" onclick="viewLogs()">View Logs</button>
    </div>
    <div class="demo-results" id="loggingResults">
      <p>Generate security events and check logging behavior.</p>
    </div>
  `;
}

function generateCodeExamples(vuln) {
  const examples = {
    'A01': {
      vulnerable: `// Vulnerable: No authorization check
app.get('/user/:id', (req, res) => {
  const user = getUserById(req.params.id);
  res.json(user);
});`,
      secure: `// Secure: Proper authorization
app.get('/user/:id', authorize, (req, res) => {
  if (req.user.id !== req.params.id && !req.user.isAdmin) {
    return res.status(403).json({error: 'Forbidden'});
  }
  const user = getUserById(req.params.id);
  res.json(user);
});`
    },
    'A03': {
      vulnerable: `// Vulnerable: Direct string concatenation
const query = "SELECT * FROM users WHERE id = '" + userId + "'";
db.query(query);`,
      secure: `// Secure: Parameterized query
const query = "SELECT * FROM users WHERE id = ?";
db.query(query, [userId]);`
    }
  };
  
  const example = examples[vuln.id];
  if (!example) {
    return '<p>Code examples not available for this vulnerability.</p>';
  }
  
  return `
    <div class="code-example">
      <span class="code-example__label">❌ Vulnerable Code:</span>
      <div class="code-highlight code-example__vulnerable" data-language="javascript">
        <button class="copy-btn" onclick="copyCode(this)">Copy</button>
        ${escapeHtml(example.vulnerable)}
      </div>
    </div>
    <div class="code-example">
      <span class="code-example__label">✅ Secure Code:</span>
      <div class="code-highlight code-example__secure" data-language="javascript">
        <button class="copy-btn" onclick="copyCode(this)">Copy</button>
        ${escapeHtml(example.secure)}
      </div>
    </div>
  `;
}

// Demo test functions
function testAccessControl() {
  const userId = document.getElementById('userId').value;
  const action = document.getElementById('userAction').value;
  const results = document.getElementById('accessResults');
  
  let message = '';
  if (userId === '1' && action === 'admin') {
    message = '🔓 SUCCESS: Admin access granted! This shows horizontal privilege escalation.';
  } else if (userId !== '123' && action === 'edit') {
    message = '🔓 SUCCESS: Unauthorized user edit! This shows IDOR vulnerability.';
  } else {
    message = '✅ Access properly controlled.';
  }
  
  results.innerHTML = `
    <div class="alert alert--${message.includes('SUCCESS') ? 'error' : 'success'}">
      ${message}
    </div>
    <pre>Request: GET /user/${userId}/${action}
Response: ${message.includes('SUCCESS') ? '200 OK' : '403 Forbidden'}</pre>
  `;
}

function testSQLInjection() {
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;
  const results = document.getElementById('sqlResults');
  
  const isInjection = password.includes("'") || password.includes('OR') || password.includes('--');
  
  results.innerHTML = `
    <div class="alert alert--${isInjection ? 'error' : 'success'}">
      ${isInjection ? '🔓 SQL Injection detected! Login bypassed.' : '✅ Normal login attempt.'}
    </div>
    <pre>Query: SELECT * FROM users WHERE username='${username}' AND password='${password}'
${isInjection ? 'Result: Authentication bypassed!' : 'Result: Authentication required'}</pre>
  `;
}

function testCrypto() {
  const data = document.getElementById('sensitiveData').value;
  const method = document.getElementById('encryptionMethod').value;
  const results = document.getElementById('cryptoResults');
  
  let output = '';
  let alert = '';
  
  switch(method) {
    case 'none':
      output = data;
      alert = 'error">⚠️ Data stored in plain text! Highly vulnerable.';
      break;
    case 'md5':
      output = 'hash: ' + btoa(data).substr(0, 16) + '...';
      alert = 'warning">⚠️ MD5 is cryptographically broken and easily reversible.';
      break;
    case 'aes':
      output = 'encrypted: AES256(' + btoa(data).replace(/./g, 'x') + ')';
      alert = 'success">✅ Strong encryption applied.';
      break;
  }
  
  results.innerHTML = `
    <div class="alert alert--${alert}
    <pre>Original: ${data}
Processed: ${output}</pre>
  `;
}

function testSSRF() {
  const url = document.getElementById('fetchUrl').value;
  const results = document.getElementById('ssrfResults');
  
  const isSSRF = url.includes('localhost') || url.includes('127.0.0.1') || 
                 url.includes('file://') || url.includes('169.254.169.254');
  
  results.innerHTML = `
    <div class="alert alert--${isSSRF ? 'error' : 'success'}">
      ${isSSRF ? '🔓 SSRF vulnerability detected! Internal resource access attempted.' : '✅ External URL seems safe.'}
    </div>
    <pre>Request URL: ${url}
${isSSRF ? 'Risk: Could access internal services or files' : 'Status: External request processed normally'}</pre>
  `;
}

function testMisconfig() {
  const check = document.getElementById('configCheck').value;
  const results = document.getElementById('misconfigResults');
  
  const issues = {
    headers: 'Missing security headers: X-Frame-Options, CSP, HSTS',
    defaults: 'Default credentials found: admin/admin',
    errors: 'Verbose error messages expose system details',
    features: 'Unnecessary services running: FTP, Telnet'
  };
  
  results.innerHTML = `
    <div class="alert alert--error">
      ⚠️ Configuration issue detected!
    </div>
    <pre>Check: ${check}
Issue: ${issues[check]}
Recommendation: Review and harden configuration</pre>
  `;
}

function testDesign() {
  const pattern = document.getElementById('designPattern').value;
  const results = document.getElementById('designResults');
  
  const flaws = {
    'no-limits': 'No rate limiting allows brute force attacks',
    'weak-recovery': 'Password recovery uses predictable questions',
    'no-verification': 'Account creation without email verification'
  };
  
  results.innerHTML = `
    <div class="alert alert--error">
      🏗️ Insecure design pattern identified!
    </div>
    <pre>Pattern: ${pattern}
Flaw: ${flaws[pattern]}
Impact: High security risk from design phase</pre>
  `;
}

function scanComponents() {
  const results = document.getElementById('componentResults');
  
  results.innerHTML = `
    <div class="alert alert--error">
      📦 Vulnerable components detected!
    </div>
    <pre>Scanning dependencies...
Found vulnerabilities:
- jQuery 2.1.1 (CVE-2015-9251)
- Bootstrap 3.3.7 (CVE-2018-14040)
- Express 4.14.0 (CVE-2017-16119)

Recommendation: Update to latest versions</pre>
  `;
}

function testAuth() {
  const attack = document.getElementById('authAttack').value;
  const results = document.getElementById('authResults');
  
  const attacks = {
    brute: 'Attempting 1000 password combinations per second',
    session: 'Session token hijacked: abc123xyz',
    credential: 'Testing 10,000 leaked username/password pairs'
  };
  
  results.innerHTML = `
    <div class="alert alert--error">
      🔐 Authentication vulnerability exploited!
    </div>
    <pre>Attack: ${attack}
Method: ${attacks[attack]}
Result: Authentication bypassed</pre>
  `;
}

function testIntegrity() {
  const url = document.getElementById('updateUrl').value;
  const verification = document.getElementById('verification').value;
  const results = document.getElementById('integrityResults');
  
  const isSecure = verification === 'signature';
  
  results.innerHTML = `
    <div class="alert alert--${isSecure ? 'success' : 'error'}">
      ${isSecure ? '✅ Update integrity verified' : '⚠️ Integrity verification failed!'}
    </div>
    <pre>Update URL: ${url}
Verification: ${verification}
${isSecure ? 'Status: Safe to install' : 'Risk: Could be malicious update'}</pre>
  `;
}

function testLogging() {
  const eventType = document.getElementById('eventType').value;
  const results = document.getElementById('loggingResults');
  
  results.innerHTML = `
    <div class="alert alert--warning">
      📝 Event generated but logging is inadequate!
    </div>
    <pre>Event: ${eventType}
Logged: Minimal information only
Missing: User context, IP address, full details
Risk: Security incidents may go undetected</pre>
  `;
}

function viewLogs() {
  const results = document.getElementById('loggingResults');
  
  results.innerHTML = `
    <div class="alert alert--error">
      📊 Log analysis reveals gaps!
    </div>
    <pre>Log Analysis:
- 45% of security events not logged
- No real-time monitoring configured
- Log retention only 7 days
- No correlation between events
Recommendation: Implement comprehensive logging</pre>
  `;
}

// Sandbox functionality
function initializeSandbox() {
  const runButton = document.getElementById('runTest');
  const clearButton = document.getElementById('clearResults');
  
  if (runButton && clearButton) {
    runButton.addEventListener('click', runSandboxTest);
    clearButton.addEventListener('click', clearSandboxResults);
  }
}

function runSandboxTest() {
  const vulnType = document.getElementById('vulnerabilityType').value;
  const payload = document.getElementById('testPayload').value;
  const results = document.getElementById('sandboxResults');
  
  if (!payload.trim()) {
    results.innerHTML = '<div class="alert alert--warning">Please enter a test payload.</div>';
    return;
  }
  
  let analysis = '';
  
  switch(vulnType) {
    case 'sql':
      analysis = analyzeSQLPayload(payload);
      break;
    case 'xss':
      analysis = analyzeXSSPayload(payload);
      break;
    case 'access':
      analysis = analyzeAccessPayload(payload);
      break;
    case 'ssrf':
      analysis = analyzeSSRFPayload(payload);
      break;
  }
  
  results.innerHTML = analysis;
}

function analyzeSQLPayload(payload) {
  const sqlKeywords = ["'", "OR", "AND", "UNION", "SELECT", "--", "/*", "*/", "DROP", "DELETE"];
  const detected = sqlKeywords.filter(keyword => 
    payload.toUpperCase().includes(keyword.toUpperCase())
  );
  
  const isMalicious = detected.length > 0;
  
  return `
    <div class="alert alert--${isMalicious ? 'error' : 'success'}">
      ${isMalicious ? '🚨 Potential SQL injection detected!' : '✅ No SQL injection patterns found'}
    </div>
    <pre>Payload: ${payload}
Detected patterns: ${detected.join(', ') || 'None'}
Risk level: ${isMalicious ? 'High' : 'Low'}
${isMalicious ? 'Recommendation: Use parameterized queries' : ''}</pre>
  `;
}

function analyzeXSSPayload(payload) {
  const xssPatterns = ["<script", "javascript:", "onload=", "onerror=", "alert(", "eval("];
  const detected = xssPatterns.filter(pattern => 
    payload.toLowerCase().includes(pattern.toLowerCase())
  );
  
  const isMalicious = detected.length > 0;
  
  return `
    <div class="alert alert--${isMalicious ? 'error' : 'success'}">
      ${isMalicious ? '🚨 Potential XSS payload detected!' : '✅ No XSS patterns found'}
    </div>
    <pre>Payload: ${payload}
Detected patterns: ${detected.join(', ') || 'None'}
Risk level: ${isMalicious ? 'High' : 'Low'}
${isMalicious ? 'Recommendation: Use output encoding and CSP' : ''}</pre>
  `;
}

function analyzeAccessPayload(payload) {
  const accessPatterns = ["../", "..\\", "/etc/passwd", "/admin", "uid=", "root"];
  const detected = accessPatterns.filter(pattern => 
    payload.toLowerCase().includes(pattern.toLowerCase())
  );
  
  const isMalicious = detected.length > 0;
  
  return `
    <div class="alert alert--${isMalicious ? 'error' : 'success'}">
      ${isMalicious ? '🚨 Potential access control bypass detected!' : '✅ No suspicious access patterns found'}
    </div>
    <pre>Payload: ${payload}
Detected patterns: ${detected.join(', ') || 'None'}
Risk level: ${isMalicious ? 'High' : 'Low'}
${isMalicious ? 'Recommendation: Implement proper access controls' : ''}</pre>
  `;
}

function analyzeSSRFPayload(payload) {
  const ssrfPatterns = ["localhost", "127.0.0.1", "169.254.169.254", "file://", "ftp://"];
  const detected = ssrfPatterns.filter(pattern => 
    payload.toLowerCase().includes(pattern.toLowerCase())
  );
  
  const isMalicious = detected.length > 0;
  
  return `
    <div class="alert alert--${isMalicious ? 'error' : 'success'}">
      ${isMalicious ? '🚨 Potential SSRF payload detected!' : '✅ No SSRF patterns found'}
    </div>
    <pre>Payload: ${payload}
Detected patterns: ${detected.join(', ') || 'None'}
Risk level: ${isMalicious ? 'High' : 'Low'}
${isMalicious ? 'Recommendation: Validate and sanitize URLs' : ''}</pre>
  `;
}

function clearSandboxResults() {
  document.getElementById('sandboxResults').innerHTML = '<p>Run a test to see results...</p>';
  document.getElementById('testPayload').value = '';
}

// Resources functionality
function initializeResources() {
  const glossary = document.getElementById('glossary');
  
  if (glossary) {
    glossary.innerHTML = Object.entries(owaspData.securityTerms)
      .map(([term, definition]) => `
        <div class="glossary-item">
          <div class="glossary-term">${term}</div>
          <div class="glossary-definition">${definition}</div>
        </div>
      `).join('');
  }
}

// Modal functionality
function initializeModal() {
  const modal = document.getElementById('modal');
  const closeBtn = document.getElementById('modalClose');
  const backdrop = document.getElementById('modalBackdrop');
  
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
}

function showModal(title, content) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = content;
  document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

// Progress functionality
function markAsCompleted(vulnId) {
  completedVulnerabilities.add(vulnId);
  updateProgress();
  
  showModal('Vulnerability Completed!', `
    <p>Great job! You've completed learning about <strong>${vulnId}</strong>.</p>
    <p>Progress: ${completedVulnerabilities.size}/10 vulnerabilities completed.</p>
    <div style="margin-top: 16px;">
      <button class="btn btn--primary" onclick="closeModal(); navigateToSection('vulnerabilities')">Continue Learning</button>
    </div>
  `);
}

function updateProgress() {
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  
  if (progressFill && progressText) {
    const completed = completedVulnerabilities.size;
    const total = owaspData.owaspTop10.length;
    const percentage = (completed / total) * 100;
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${completed} / ${total} completed`;
  }
}

// Helper functions
function setPayload(payload) {
  const fetchUrlElement = document.getElementById('fetchUrl');
  if (fetchUrlElement) {
    fetchUrlElement.value = payload;
  }
}

function copyCode(button) {
  const codeBlock = button.parentElement;
  const text = codeBlock.textContent.replace('Copy', '').trim();
  
  navigator.clipboard.writeText(text).then(() => {
    const originalText = button.textContent;
    button.textContent = 'Copied!';
    setTimeout(() => {
      button.textContent = originalText;
    }, 2000);
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}