---
code: P01
title: "Five-Storey Mixed-Use Building"
date: "November 2026"
type: "Independent academic project"
software: [AutoCAD 2027, Revit 2027, SAP2000 v27.1, Excel, ProjectLibre]
status: "Modeled and analyzed"
summary: "A study of a concrete building with shops, offices, and apartments, taken from first drawings to a construction plan."
group: Design
featured: true
cover: p01/street
gallery:
  - { file: p01/section, title: "Section A-A", tool: "AutoCAD" }
  - { file: p01/elevation, title: "South elevation", tool: "AutoCAD" }
  - { file: p01/plan-gf, title: "Ground-floor plan", tool: "Revit" }
  - { file: p01/plan-typ, title: "Apartment floor plan", tool: "Revit" }
  - { file: p01/framing, title: "First-floor framing plan", tool: "Revit" }
  - { file: p01/details, title: "Beam and column details", tool: "AutoCAD" }
  - { file: p01/cutaway, title: "Apartment floor in 3D", tool: "Revit" }
  - { file: p01/structure, title: "Structural model", tool: "Revit" }
  - { file: p01/rebar, title: "Typical reinforcement", tool: "Revit" }
  - { file: p01/sap, title: "Analysis frame", tool: "SAP2000 data" }
  - { file: p01/gantt, title: "Construction plan", tool: "Planning chart" }
reports:
  - { title: "Project report", file: P01_Five-Storey_Building_Report.pdf, pages: 73 }
---
## The problem
Design a five-storey building for an assumed site in Yogyakarta, where earthquakes are a serious risk.

## The building
- Size: 24 x 18 m, with 2,160 m² of floor space
- Ground floor: three shops, entrance, and eight parking spaces
- First floor: offices
- Upper three floors: two three-bedroom apartments each
- Structure: reinforced-concrete special moment frame

## Method
1. Set the design rules, loads, and assumptions.
2. Draw the building in AutoCAD.
3. Compare two structural systems in SAP2000.
4. Check the structure with separate hand calculations.
5. Build a coordinated Revit model.
6. Measure materials and plan the construction work.

Python, C#, and AutoLISP scripts built the models and drawings from shared data tables.

## Results in the report
| Item | Result |
|---|---|
| Frame members | 333, with no design error reported |
| Columns | 600 x 600 mm |
| Design base shear | 2,342 kN in the model; 2,281 kN by hand |
| Concrete | 945.96 m³ |
| Reinforcement | 126.85 t |
| Planned construction time | 289 working days |
| Revit drawing set | 16 A3 sheets |
| Unresolved model clashes | 0 |

## Limits
- Site and soil are assumed. No soil test was made.
- Prices and building services are not complete.
- Some code clauses still need checking.
- The sideways movement (drift) check is not final. One earthquake-code rule still needs checking.
- This is student work. It is not for construction.

## Main lesson
500 mm columns passed the member checks but failed in joint shear. The joints set the final column size.
