/* =========================================================
   SMART STUDENT PERFORMANCE ANALYZER  ·  script.js
   ---------------------------------------------------------
   Allowed JavaScript topics in this file (and ONLY these):
     Topic 4 : Operators
     Topic 5 : Strings & Template Literals

   Deliberately NO if/else, for, while or switch statements.
   Every decision is made with the ternary operator (?:)
   together with the logical operators && || ! .
   Every string is shown with clear comments so students
   can identify each concept during the presentation.
   ========================================================= */

/* ---------------------------------------------------------
   1) SAMPLE STUDENT DATA
   - Object creation (object literal {})
   - The keys are stored in UPPERCASE so the search box can
     use the `in` operator after toUpperCase().
   --------------------------------------------------------- */
const studentDatabase = {
  "AARAV SHARMA":   { english: 78, mathematics: 92, science: 85, computer: 90, social: 80 },
  "PRIYA PATEL":    { english: 88, mathematics: 76, science: 91, computer: 84, social: 89 },
  "RAHUL VERMA":    { english: 55, mathematics: 42, science: 61, computer: 48, social: 58 },
  "SNEHA IYER":     { english: 96, mathematics: 98, science: 94, computer: 99, social: 92 },
  "MOHAMMED KHAN":  { english: 64, mathematics: 58, science: 71, computer: 66, social: 60 }
};

/* One long string of names — searched with includes() in the Search section.
   `let` so we can update it with the += assignment operator. */
let allStudentNames = "Aarav Sharma, Priya Patel, Rahul Verma, Sneha Iyer, Mohammed Khan";

/* ---------------------------------------------------------
   2) STUDENT COUNTER  (increment ++ / decrement --)
   --------------------------------------------------------- */
let studentsAnalyzed = 0;

/* Last calculation — kept so the logical-operator lab can use it */
let lastPercentage = 0;
let lastTotal = 0;
let lastName = "";

/* ---------------------------------------------------------
   3) SMALL HELPERS
   --------------------------------------------------------- */
function byId(id) {
  return document.getElementById(id);   // returns an element or null
}

/* ---------------------------------------------------------
   4) CALCULATE PERFORMANCE
   --------------------------------------------------------- */
function calculatePerformance() {

  /* ---- STRINGS: clean the typed name ---- */
  const rawName = byId("studentName").value;
  const cleanName = rawName.trim().replaceAll("  ", " ");  // trim() + replaceAll()

  /* ---- Read the five marks and convert text → number ---- */
  const english    = Number(byId("markEnglish").value);
  const mathematics = Number(byId("markMathematics").value);
  const science    = Number(byId("markScience").value);
  const computer   = Number(byId("markComputer").value);
  const social     = Number(byId("markSocial").value);

  /* ---- VALIDATION with logical operators ---- */
  // !==  strict inequality : the name must NOT be an empty string
  const namePresent = cleanName !== "";

  // && logical AND : every mark must exist (Number("") would be 0, NaN means empty)
  const marksPresent = !Number.isNaN(english) && !Number.isNaN(mathematics) &&
                       !Number.isNaN(science) && !Number.isNaN(computer) &&
                       !Number.isNaN(social) &&
                       byId("markEnglish").value !== "" &&
                       byId("markMathematics").value !== "" &&
                       byId("markScience").value !== "" &&
                       byId("markComputer").value !== "" &&
                       byId("markSocial").value !== "";

  // >= and <= comparison : every mark must be between 0 and 100
  const marksInRange = english >= 0 && english <= 100 &&
                       mathematics >= 0 && mathematics <= 100 &&
                       science >= 0 && science <= 100 &&
                       computer >= 0 && computer <= 100 &&
                       social >= 0 && social <= 100;

  // ready = true only when ALL three conditions are true (&&)
  const ready = namePresent && marksPresent && marksInRange;

  /* ---- TERNARY OPERATOR decides success or error message ---- */
  ready
    ? renderReport(cleanName, english, mathematics, science, computer, social)
    : showError();
}

function showError() {
  const msg = byId("studentName").value.trim() === ""
    ? "⚠️ Please type the student name first."
    : "⚠️ Please enter valid marks (0 – 100) in all five subjects.";

  byId("formMessage").textContent = msg;   // text assignment (safe)
  byId("formMessage").className = "form-message err";
  byId("resultCard").classList.add("hidden");
  byId("emptyState").classList.remove("hidden");
}

/* ---------------------------------------------------------
   5) RENDER THE RESULT REPORT (template literal!)
   --------------------------------------------------------- */
function renderReport(name, english, mathematics, science, computer, social) {

  /* ===== ARITHMETIC OPERATORS ===== */

  // = and += : build the total mark by mark
  let total = 0;
  total += english;        // total = total + english
  total += mathematics;
  total += science;
  total += computer;
  total += social;

  const lostMarks = 500 - total;          // subtraction
  const average   = total / 5;            // division   (5 subjects)
  const percentage = (total * 100) / 500; // multiplication + division
  const parity    = total % 2 === 0 ? "even" : "odd";   // modulus + ternary

  /* ===== COMPARISON + COERCION: count failed subjects without any loop =====
     (true coerces to 1, false coerces to 0 when you add them) */
  const fails = (english < 40) + (mathematics < 40) + (science < 40) +
                (computer < 40) + (social < 40);

  /* ===== TERNARY OPERATOR: grade scale ===== */
  const grade = percentage >= 90 ? "A+"
              : percentage >= 80 ? "A"
              : percentage >= 70 ? "B+"
              : percentage >= 60 ? "B"
              : percentage >= 50 ? "C"
              : percentage >= 40 ? "D"
              : "F";

  /* ===== LOGICAL OPERATORS ===== */
  const passed         = percentage >= 40;                 // pass mark = 40%
  const distinction    = percentage >= 75 && fails === 0;  // && AND, === strict equality
  const needsAttention = !passed || fails > 0;             // ! NOT, || OR
  const status         = passed ? "PASS ✅" : "FAIL ❌";    // ternary

  /* ===== INCREMENT OPERATOR ===== */
  studentsAnalyzed++;   // one more student analysed  →  updates the hero counter

  /* ===== `new` OPERATOR: date object for the report timestamp ===== */
  const reportTime = new Date().toLocaleString();

  /* ===== SPREAD OPERATOR: save this student into the database ===== */
  const marksObject = { english, mathematics, science, computer, social };
  const upperKey = name.toUpperCase();                       // toUpperCase()
  studentDatabase[upperKey] = { ...marksObject, percentage: Number(percentage.toFixed(2)) };

  /* ===== STRING CONCATENATION with += (only if the name is new) ===== */
  allStudentNames = allStudentNames.includes(name)     // includes()
    ? allStudentNames
    : allStudentNames + ", " + name;                   // + concatenation

  /* ===== TEMPLATE LITERAL: the whole report ===== */
  const reportHTML = `
    <div class="report-top">
      <div>
        <h3>${name.toUpperCase()}</h3>
        <p>Original: ${name} · Lowercase: ${name.toLowerCase()} · Characters: ${name.length}</p>
      </div>
      <span class="grade-badge">${grade}</span>
    </div>

    <div class="stat-grid">
      <div class="stat"><span>Total Marks</span><strong>${total} / 500</strong></div>
      <div class="stat"><span>Average</span><strong>${average.toFixed(2)}</strong></div>
      <div class="stat"><span>Percentage</span><strong>${percentage.toFixed(2)}%</strong></div>
      <div class="stat"><span>Status</span><strong>${status}</strong></div>
      <div class="stat"><span>Marks Lost (−)</span><strong>${lostMarks}</strong></div>
      <div class="stat"><span>Subjects &lt; 40</span><strong>${fails}</strong></div>
    </div>

    <p class="remark">
      ${distinction
        ? "🏆 Outstanding! Distinction with every subject above 40."
        : needsAttention
          ? "⚠️ Needs attention — focus on the subjects marked Fail below."
          : "👍 Good work — keep this performance going!"}
    </p>

    <table class="mark-table">
      <tr><th>Subject</th><th>Marks (out of 100)</th><th>Result</th></tr>
      <tr><td>English</td><td>${english}</td><td>${english >= 40 ? '<span class="pill pill-pass">Pass</span>' : '<span class="pill pill-fail">Fail</span>'}</td></tr>
      <tr><td>Mathematics</td><td>${mathematics}</td><td>${mathematics >= 40 ? '<span class="pill pill-pass">Pass</span>' : '<span class="pill pill-fail">Fail</span>'}</td></tr>
      <tr><td>Science</td><td>${science}</td><td>${science >= 40 ? '<span class="pill pill-pass">Pass</span>' : '<span class="pill pill-fail">Fail</span>'}</td></tr>
      <tr><td>Computer Science</td><td>${computer}</td><td>${computer >= 40 ? '<span class="pill pill-pass">Pass</span>' : '<span class="pill pill-fail">Fail</span>'}</td></tr>
      <tr><td>Social Studies</td><td>${social}</td><td>${social >= 40 ? '<span class="pill pill-pass">Pass</span>' : '<span class="pill pill-fail">Fail</span>'}</td></tr>
    </table>

    <div class="report-footer">
      <span>🗓 Generated: ${reportTime}</span>
      <span>🔗 Slug: ${name.replaceAll(" ", "-").toLowerCase()}</span>
      <span>🔢 Total is ${parity}</span>
      <span>👤 Students analysed: ${studentsAnalyzed}</span>
    </div>
  `;

  byId("reportBody").innerHTML = reportHTML;
  byId("resultCard").classList.remove("hidden");
  byId("emptyState").classList.add("hidden");
  byId("formMessage").textContent = `✅ Report generated for ${name} — ${percentage.toFixed(2)}% (${grade}).`;
  byId("formMessage").className = "form-message ok";

  /* Keep the lab + counter in sync */
  lastPercentage = percentage;
  lastTotal = total;
  lastName = name;
  updateCounter();
  updateLogicalLab();
}

/* ---------------------------------------------------------
   6) SAMPLE & RESET
   --------------------------------------------------------- */
function loadSample() {
  byId("studentName").value = "Aarav Sharma";
  byId("markEnglish").value = 78;
  byId("markMathematics").value = 92;
  byId("markScience").value = 85;
  byId("markComputer").value = 90;
  byId("markSocial").value = 80;
  byId("formMessage").textContent = "🧩 Sample student loaded — now click Calculate Performance.";
  byId("formMessage").className = "form-message ok";
}

function resetForm() {
  byId("studentName").value = "";
  byId("markEnglish").value = "";
  byId("markMathematics").value = "";
  byId("markScience").value = "";
  byId("markComputer").value = "";
  byId("markSocial").value = "";
  byId("formMessage").textContent = "↺ Form reset.";
  byId("formMessage").className = "form-message";
  byId("resultCard").classList.add("hidden");
  byId("emptyState").classList.remove("hidden");
}

/* ---------------------------------------------------------
   7) NAME ANALYSIS  (Strings & Template Literals showcase)
   --------------------------------------------------------- */
function analyzeName() {
  const rawName = byId("studentName").value;
  const cleanName = rawName.trim().replaceAll("  ", " ");

  const ready = cleanName.length > 0;   // .length + comparison

  byId("nameResults").innerHTML = ready
    ? buildNameRows(rawName, cleanName)
    : `<div class="empty-state">Type a student name in section 1, then click <strong>Analyze Name</strong>.</div>`;
}

function buildNameRows(rawName, name) {

  /* split() → array of words, then bracket access (no loops!) */
  const parts = name.split(" ");
  const firstName = parts[0] ?? "—";                    // ?? nullish coalescing
  const lastName  = parts[parts.length - 1] ?? "—";
  const spaceIndex = name.indexOf(" ");                 // indexOf()

  const row = (k, v) => `
    <div class="name-item">
      <span class="k">${k}</span>
      <span class="v">${v}</span>
    </div>`;

  return `
    ${row("Original (cleaned)", name)}
    ${row("toUpperCase()", `<b>${name.toUpperCase()}</b>`)}
    ${row("toLowerCase()", `<b>${name.toLowerCase()}</b>`)}
    ${row("Character count (length)", `<b>${name.length}</b> characters`)}
    ${row("First character — [0] / charAt(0)", `<b>${name[0]}</b> · <b>${name.charAt(0)}</b> (code ${name.charCodeAt(0)})`)}
    ${row("Second character — charCodeAt(1)", `<b>${name.charAt(1)}</b> (code ${name.charCodeAt(1)})`)}
    ${row("slice(0, 5) — first 5 chars", `<b>${name.slice(0, 5)}</b>`)}
    ${row("substring(0, 5) — same indexes", `<b>${name.substring(0, 5)}</b>`)}
    ${row("slice(-6) — last 6 chars", `<b>${name.slice(-6)}</b>`)}
    ${row("trim() on raw input", `<b>${rawName.trim()}</b>`)}
    ${row("trimStart() / trimEnd()", `<b>${rawName.trimStart()}</b> | <b>${rawName.trimEnd()}</b>`)}
    ${row("replace(' ', '-') — first space", `<b>${name.replace(" ", "-")}</b>`)}
    ${row("replaceAll(' ', '-') — all spaces", `<b>${name.replaceAll(" ", "-")}</b>`)}
    ${row("Double-space fix: replaceAll('  '," + "' ')", `<b>${rawName.replaceAll("  ", " ")}</b> → then ${name.length} chars`)}
    ${row("indexOf(' ') — first space", spaceIndex === -1 ? `<b>-1</b> (single word)` : `<b>${spaceIndex}</b>`)}
    ${row("split(' ') — words", `<b>[${parts.join(", ")}]</b> → ${parts.length} word(s)`)}
    ${row("First / last name", `<b>${firstName}</b> · <b>${lastName}</b>`)}
    ${row("includes('a') / startsWith(first letter)",
          `includes("a") → <b>${name.includes("a")}</b> · startsWith("${name.charAt(0)}") → <b>${name.startsWith(name.charAt(0))}</b>`)}
    ${row("Immutability check",
          `name[0] = "z" does nothing → still <b>${name}</b>`)}
    <div class="name-note">
      📌 <b>Immutability:</b> none of the methods above change <code>${name}</code> —
      each one returns a <b>new</b> string, which is why we store results in new variables.
    </div>
  `;
}

/* ---------------------------------------------------------
   8) SEARCH STUDENT
   `in` operator · includes() · optional chaining ?. · ??
   --------------------------------------------------------- */
function searchStudent() {
  const term = byId("searchInput").value;
  const key = term.trim().toUpperCase();          // trim() + toUpperCase()

  const hasQuery  = key !== "";                   // !== comparison
  const exactHit  = hasQuery && key in studentDatabase;   // `in` operator
  const knownKeys = Object.keys(studentDatabase).join("|").toUpperCase(); // array → string
  const savedHit  = hasQuery && knownKeys.includes(key); // includes(): full-ish name typed
  const partialHit = hasQuery && allStudentNames.toUpperCase().includes(key); // includes()

  const record = studentDatabase[key];            // undefined when missing (no crash)

  const html = exactHit
    ? buildFoundCard(key, record)
    : savedHit
      ? `<div class="warn-card">🟠 A saved report exists for a name starting with
           “${term.trim()}” — type the <b>full name</b> to open it.</div>`
      : partialHit
        ? `<div class="warn-card">🟡 The name <b>${term.trim()}</b> is in our class list,
             but no report was calculated for it yet — add marks in section 1 first.</div>`
        : `<div class="miss-card">🔴 No student found for “${term.trim()}”.
             Try one of the sample names below.</div>`;

  byId("searchResult").innerHTML = html;
}

function buildFoundCard(key, record) {
  /* Arithmetic operators: percentage is re-checked straight from the marks,
     so the pre-saved sample students display correctly too.
     `record?.x ?? 0` keeps the reading safe if a field is missing. */
  const total = (record?.english ?? 0) + (record?.mathematics ?? 0) +
                (record?.science ?? 0) + (record?.computer ?? 0) + (record?.social ?? 0);
  const pct = record?.percentage ?? (total * 100) / 500;   // ?. + ?? safe reading
  const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B+"
              : pct >= 60 ? "B" : pct >= 50 ? "C" : pct >= 40 ? "D" : "F";

  return `
    <div class="found-card">
      <h4>✅ ${key} <span class="pill pill-pass">${grade}</span></h4>
      <p class="meta">English ${record?.english ?? "—"} · Mathematics ${record?.mathematics ?? "—"} ·
         Science ${record?.science ?? "—"} · Computer ${record?.computer ?? "—"} ·
         Social ${record?.social ?? "—"}</p>
      <p class="meta">Total ${total} / 500 · Percentage: ${pct}% ${pct >= 40 ? "· PASS ✅" : "· FAIL ❌"}</p>
      <p class="meta">Matched with: <code>in</code> operator + <code>?.</code> / <code>??</code> display</p>
    </div>`;
}

function fillSearch(name) {
  byId("searchInput").value = name;
  searchStudent();
}

/* ---------------------------------------------------------
   9) COUNTER (++ / --)
   --------------------------------------------------------- */
function increaseCounter() {
  studentsAnalyzed++;                              // increment operator
  updateCounter();
}

function decreaseCounter() {
  studentsAnalyzed--;                              // decrement operator
  studentsAnalyzed = studentsAnalyzed < 0 ? 0 : studentsAnalyzed;  // never below 0
  updateCounter();
}

function updateCounter() {
  byId("counterValue").textContent = studentsAnalyzed;
}

/* ---------------------------------------------------------
   10) OPERATOR LAB — live outputs built with template literals
   --------------------------------------------------------- */
function updateLogicalLab() {
  const p = lastPercentage;
  const t = lastTotal;

  byId("outLogical").innerHTML = `
    <div><code>${p.toFixed(1)} &gt;= 40 &amp;&amp; ${t} &gt;= 200</code> → <b>${p >= 40 && t >= 200}</b> (both must be true)</div>
    <div><code>${p.toFixed(1)} &lt; 40 || ${(t / 5).toFixed(1)} &lt; 40</code> → <b>${p < 40 || (t / 5) < 40}</b> (either is enough)</div>
    <div><code>!(${p.toFixed(1)} &gt;= 40)</code> → <b>${!(p >= 40)}</b> (flips the answer)</div>
    <div><code>${lastName || "student"} passed?</code> → <b>${p >= 40 ? "YES" : "NO"}</b> (ternary)</div>`;
}

function runOperatorLab() {

  /* ---- Assignment operators: a real += -= *= /= chain on a string ---- */
  let steps = "";
  let m = 100;
  steps += `marks = ${m}`;      // =  and  +=  (string building with +=)
  m += 20;  steps += `  →  += 20  →  ${m}`;
  m -= 10;  steps += `  →  -= 10  →  ${m}`;
  m *= 2;   steps += `  →  *= 2   →  ${m}`;
  m /= 4;   steps += `  →  /= 4   →  ${m}`;
  byId("outAssignment").textContent = steps;

  /* ---- Comparison operators (loose vs strict shown together) ---- */
  byId("outComparison").innerHTML = `
    <div><code>"50" == 50</code> → <b>${"50" == 50}</b> &nbsp;(types converted)</div>
    <div><code>"50" === 50</code> → <b>${"50" === 50}</b> &nbsp;(value AND type)</div>
    <div><code>"50" != 50</code> → <b>${"50" != 50}</b> &nbsp;|&nbsp; <code>"50" !== 50</code> → <b>${"50" !== 50}</b></div>
    <div><code>90 &gt; 85</code> → <b>${90 > 85}</b> &nbsp; <code>42 &lt; 40</code> → <b>${42 < 40}</b></div>
    <div><code>90 &gt;= 90</code> → <b>${90 >= 90}</b> &nbsp; <code>75 &lt;= 75</code> → <b>${75 <= 75}</b></div>`;

  /* ---- Increment / decrement live counter ---- */
  byId("outIncrement").textContent =
    `studentsAnalyzed is now ${studentsAnalyzed}  (each click does one ++ or one --)`;

  /* ---- typeof ---- */
  byId("outTypeof").innerHTML = `
    <div><code>typeof 84.6</code> → <b>${typeof 84.6}</b></div>
    <div><code>typeof "Aarav Sharma"</code> → <b>${typeof "Aarav Sharma"}</b></div>
    <div><code>typeof true</code> → <b>${typeof true}</b></div>
    <div><code>typeof undefined</code> → <b>${typeof undefined}</b></div>`;

  /* ---- delete ---- */
  const temp = { name: "Test Student", bonus: 5 };
  delete temp.bonus;                                   // removes the property
  byId("outDelete").innerHTML = `
    <div><code>delete temp.bonus</code> → <b>done</b></div>
    <div><code>"bonus" in temp</code> → <b>${"bonus" in temp}</b> &nbsp;|&nbsp;
         <code>"name" in temp</code> → <b>${"name" in temp}</b></div>`;

  /* ---- in ---- */
  byId("outIn").innerHTML = `
    <div><code>"SNEHA IYER" in studentDatabase</code> → <b>${"SNEHA IYER" in studentDatabase}</b></div>
    <div><code>"IRON MAN" in studentDatabase</code> → <b>${"IRON MAN" in studentDatabase}</b></div>`;

  /* ---- new ---- */
  const now = new Date();
  byId("outNew").innerHTML = `
    <div><code>new Date()</code> → <b>${now.toLocaleString()}</b></div>
    <div><code>reportTime</code> is added to every generated report.</div>`;

  /* ---- comma operator ---- */
  let a = 5, b = 10;                                   // comma separates declarations
  byId("outComma").innerHTML = `
    <div><code>let a = 5, b = 10</code> → a = <b>${a}</b>, b = <b>${b}</b></div>
    <div><code>(a = 5, b = 10, a + b)</code> → <b>${(a = 5, b = 10, a + b)}</b> (keeps the last value)</div>`;

  /* ---- spread ---- */
  const base = { school: "Green Valley High" };
  const clone = { ...base, name: lastName || "New Student" };
  byId("outSpread").innerHTML = `
    <div><code>{ ...base, name: "..." }</code> → <b>{ school: "${clone.school}", name: "${clone.name}" }</b></div>
    <div>Used when saving a student: <code>{ ...marksObject, percentage }</code></div>`;

  /* ---- optional chaining + nullish coalescing ---- */
  byId("outSafe").innerHTML = `
    <div><code>studentDatabase["GHOST"]?.percentage</code> → <b>${studentDatabase["GHOST"]?.percentage}</b> (no crash!)</div>
    <div><code>studentDatabase["GHOST"]?.percentage ?? "not found"</code> → <b>${studentDatabase["GHOST"]?.percentage ?? "not found"}</b></div>
    <div><code>studentDatabase["SNEHA IYER"]?.percentage ?? 0</code> → <b>${studentDatabase["SNEHA IYER"]?.percentage ?? 0}</b></div>
    <div><code>null ?? "default"</code> → <b>${null ?? "default"}</b> &nbsp;|&nbsp; <code>0 ?? 9</code> → <b>${0 ?? 9}</b></div>`;

  /* ---- precedence ---- */
  byId("outPrecedence").innerHTML = `
    <div><code>2 + 3 * 4</code> → <b>${2 + 3 * 4}</b> &nbsp;(× before +)</div>
    <div><code>(2 + 3) * 4</code> → <b>${(2 + 3) * 4}</b> &nbsp;(parentheses win)</div>
    <div><code>100 - 10 + 5</code> → <b>${100 - 10 + 5}</b> &nbsp;(left to right)</div>
    <div><code>true || false && false</code> → <b>${true || false && false}</b> &nbsp;(&amp;&amp; before ||)</div>`;

  /* ---- type coercion ---- */
  byId("outCoercion").innerHTML = `
    <div><code>"5" + 2</code> → <b>"${"5" + 2}"</b> &nbsp;(+ joins text)</div>
    <div><code>"5" - 2</code> → <b>${"5" - 2}</b> &nbsp;(− forces a number)</div>
    <div><code>10 / "5"</code> → <b>${10 / "5"}</b> &nbsp;|&nbsp; <code>"10" * "5"</code> → <b>${"10" * "5"}</b></div>
    <div><code>(42 &lt; 40) + (78 &lt; 40)</code> → <b>${(42 < 40) + (78 < 40)}</b> &nbsp;(false→0, true→1)</div>`;

  /* ---- strings quick lab ---- */
  const s = "  Aarav Sharma  ";
  const word = "abc";
  word[0] = "z";                                      // does nothing — strings are immutable
  byId("outStrLab").innerHTML = `
    <div><code>const s = "  Aarav Sharma  "</code></div>
    <div><code>s.trim()</code> → <b>"${s.trim()}"</b> &nbsp;·&nbsp;
         <code>s.trimStart()</code> → <b>"${s.trimStart()}"</b> &nbsp;·&nbsp;
         <code>s.trimEnd()</code> → <b>"${s.trimEnd()}"</b></div>
    <div><code>s.trim().slice(0, 5)</code> → <b>"${s.trim().slice(0, 5)}"</b> &nbsp;·&nbsp;
         <code>s.trim().substring(7, 13)</code> → <b>"${s.trim().substring(7, 13)}"</b></div>
    <div><code>s.trim().replace(" ", "-")</code> → <b>"${s.trim().replace(" ", "-")}"</b> &nbsp;·&nbsp;
         <code>s.trim().replaceAll(" ", "-")</code> → <b>"${s.trim().replaceAll(" ", "-")}"</b></div>
    <div><code>s.trim().includes("Sharma")</code> → <b>${s.trim().includes("Sharma")}</b> &nbsp;·&nbsp;
         <code>s.trim().indexOf("Sharma")</code> → <b>${s.trim().indexOf("Sharma")}</b> &nbsp;·&nbsp;
         <code>s.trim().startsWith("Aarav")</code> → <b>${s.trim().startsWith("Aarav")}</b></div>
    <div><code>s.trim().split(" ")</code> → <b>[${s.trim().split(" ").join(", ")}]</b> &nbsp;·&nbsp;
         <code>s.trim().charAt(0)</code> → <b>${s.trim().charAt(0)}</b> &nbsp;·&nbsp;
         <code>s.trim().charCodeAt(0)</code> → <b>${s.trim().charCodeAt(0)}</b></div>
    <div><code>let word = "abc"; word[0] = "z"; word</code> → <b>${word}</b>
         &nbsp;← string immutability (change is impossible)</div>`;
}

/* ---------------------------------------------------------
   11) STARTUP
   --------------------------------------------------------- */
function init() {
  updateCounter();
  runOperatorLab();
  updateLogicalLab();
}

init();
