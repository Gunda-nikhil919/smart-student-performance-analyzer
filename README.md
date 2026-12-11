# 📘 Smart Student Performance Analyzer

A professional, interactive student performance dashboard built with **HTML, CSS and Vanilla JavaScript** for a JavaScript classroom presentation.

Enter a student's name and five subject marks to get total, average, percentage, grade and a personalized report — while the whole application demonstrates **two JavaScript topics in practice**:

1. **Topic 4 — Operators** (arithmetic, assignment, comparison, logical, increment/decrement, ternary, `typeof`, `delete`, `in`, `new`, comma, spread, `?.`, `??`, precedence & type coercion)
2. **Topic 5 — Strings & Template Literals** (concatenation, backticks + `${}`, length, character access, `charAt`/`charCodeAt`, case methods, `trim` family, `slice`/`substring`, `replace`/`replaceAll`, `includes`/`indexOf`/`startsWith`/`split`, immutability)

> **Scope rule:** no `if/else`, `for`, `while` or `switch` statements — every decision is made with the ternary operator `?:` plus `&&`, `||`, `!`, so all application functionality stays inside the two assigned topics.

## 📁 Project structure

| File | Role |
|---|---|
| `index.html` | Page structure: form, result card, name analysis, search, Operator Lab, "JavaScript Concepts Explained" (Part A + Part B) |
| `style.css` | Responsive dashboard styling |
| `script.js` | Application logic, commented for each operator / string method |
| `presentation-script.md` | Short classroom presentation script (~8–10 min) with Q&A |

## ▶️ How to run

No build step, no backend, no APIs — just open it:

```bash
# option 1: open directly
open index.html

# option 2: serve locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 🚀 How to use

1. **Load Sample Student** (or type a name + five marks out of 100)
2. Click **⚡ Calculate Performance** → result card with total / average / percentage / grade
3. Click **🔍 Analyze Name** → uppercase, lowercase, length, `slice`, `split`, etc.
4. Use the **Search** section — sample chips search saved reports (`in`, `includes()`, `?.`, `??`)
5. Scroll to the **Operator Lab** for live outputs of every operator
6. Scroll to **JavaScript Concepts Explained** — each card shows name, meaning, the exact code used in this project, where it is used, and an example with output

## 🎤 Presentation

See [`presentation-script.md`](presentation-script.md) for a ready-to-read script covering both topics using this live app.
