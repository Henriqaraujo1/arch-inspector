# 🏗️ ArchLens

> **Analyze. Understand. Refactor.**

ArchLens is a static architecture analyzer designed to help developers understand large codebases before refactoring them.

Instead of simply counting lines of code, ArchLens maps the application's architecture, identifies responsibilities, measures complexity, and generates actionable reports for software modernization.

---

## 🎯 Goals

- Analyze the architecture of existing projects.
- Detect code smells and architectural issues.
- Generate technical documentation automatically.
- Identify components, hooks, services, APIs and dependencies.
- Suggest a modular folder structure.
- Create a safe refactoring roadmap.

---

## 🚀 Features

### Project Analysis

- Project inventory
- Folder structure mapping
- File statistics
- Dependency analysis
- Framework detection

### Code Analysis

- React Components
- Hooks
- Functions
- Classes
- Interfaces
- Types
- Enums
- Variables

### Architecture Analysis

- Responsibility mapping
- Coupling analysis
- Complexity analysis
- API usage
- State management
- Dead code detection
- Large file detection
- Large function detection

### Reports

- Markdown
- JSON
- HTML
- Architecture Score
- Refactoring Plan

---

# 📁 Project Structure

```
src/

├── analyzers/
├── cli/
├── core/
├── models/
├── reports/
├── services/
├── types/
└── utils/
```

---

# 📊 Planned Reports

After analyzing a project, ArchLens will generate:

```
output/

├── json/
│   └── summary.json
│
├── markdown/
│   ├── architecture.md
│   ├── project-map.md
│   ├── api-analysis.md
│   ├── complexity.md
│   └── refactor-plan.md
│
├── html/
│   └── architecture.html
│
└── diagrams/
```

---

# 🛠 Roadmap

## Sprint 1

- [x] Project scanner
- [x] File inventory
- [ ] Package detection
- [ ] JSON report

---

## Sprint 2

- [ ] AST Analysis
- [ ] React Components
- [ ] Hooks
- [ ] Functions
- [ ] Imports
- [ ] Exports

---

## Sprint 3

- [ ] Dependency Graph
- [ ] API Mapping
- [ ] State Analysis
- [ ] Complexity Score

---

## Sprint 4

- [ ] Architecture Report
- [ ] Folder Suggestions
- [ ] Refactoring Plan
- [ ] Architecture Score

---

## Sprint 5

- [ ] HTML Dashboard
- [ ] Interactive Reports
- [ ] Charts
- [ ] Dependency Visualization

---

# 💡 Example

```bash
archlens analyze ./my-project
```

Output:

```
Scanning project...

✔ React detected

✔ TypeScript detected

✔ 37 files analyzed

✔ Architecture Score: 71/100

✔ Reports generated
```

---

# 📈 Planned Metrics

- Total Files
- Total Lines
- Components
- Hooks
- Functions
- Services
- API Calls
- Complexity Score
- Largest Components
- Largest Functions
- Dependency Graph
- Dead Code
- Circular Dependencies
- Code Duplication
- Refactoring Opportunities

---

# 🎯 Future Versions

- React
- Next.js
- Node.js
- NestJS
- Vue
- Angular
- Java
- C#
- Python

---

# 🤝 Contributing

Contributions are welcome!

Feel free to open Issues and Pull Requests.

---

# 📄 License

MIT License
