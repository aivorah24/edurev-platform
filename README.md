# EduRev-like Education Platform

A comprehensive education platform with curriculum syllabus for multiple boards and programs.

## Features

- **Multiple Boards**: CBSE, ICSE, State Boards, Olympiads, and IB World School
- **Classes 1-12**: Complete syllabus coverage for all school classes
- **5 Olympiads**: IMO, ISO, IEO, IGKO, ICO with accurate SOF syllabus
- **IB Programmes**: PYP, MYP, and DP with official IB curriculum framework
- **Chapter-wise Syllabus**: Each subject has detailed chapters with topics and concepts
- **Interactive UI**: Class selection tabs, subject chips, and syllabus modal

## Curriculum Coverage

### NCERT/CBSE/ICSE/State Boards (Classes 1-12)
- **64 subjects** covering Mathematics, English, Hindi, Science, Social Science, Physics, Chemistry, Biology, Business Studies, Accountancy, Geography, Computer Science, and EVS

### Olympiads (SOF)
- **IMO** (International Mathematics Olympiad) - Classes 1-12
- **ISO** (International Science Olympiad) - Classes 1-12
- **IEO** (International English Olympiad) - Classes 1-12
- **IGKO** (International General Knowledge Olympiad) - Classes 1-10
- **ICO** (International Computer Science Olympiad) - Classes 1-10

### IB Programmes
- **PYP** (Primary Years Programme) - Classes 1-5 (7 subjects: Language, Mathematics, Science, Social Studies, Arts, PSPE, Technology)
- **MYP** (Middle Years Programme) - Classes 6-10 (8 subjects: Language & Literature, Language Acquisition, Individuals & Societies, Sciences, Mathematics, Arts, Physical & Health Education, Design)
- **DP** (Diploma Programme) - Classes 11-12 (6 subject groups + Core: Language A, Language B, Individuals & Societies, Sciences, Mathematics, The Arts, TOK/EE/CAS)

## Statistics

| Category | Subjects | Chapters |
|----------|----------|----------|
| NCERT/Board | 64 | 656 |
| Olympiads | 56 | 248 |
| IB | 89 | 381 |
| **Total** | **209** | **1,285** |

## Files

- `index.html` - Main HTML page with platform layout
- `styles.css` - Platform styling
- `script.js` - Interactive functionality (class tabs, modals, syllabus rendering)
- `syllabus.js` - Class and subject data structure
- `syllabus-full.js` - Complete syllabus database with chapters, topics, and concepts

## Usage

1. Open `index.html` in a browser
2. Select a board tab (CBSE, ICSE, State Boards, Olympiads, or IB World School)
3. Click on a class card to view subjects
4. Click on a subject chip to see chapter-wise syllabus with topics and concepts

## Preview Server

Run a local server to preview:
```bash
cd /opt/sandbox/workspace/edurev-platform
python3 -m http.server 8091
```
Then visit `http://127.0.0.1:8091/`

## License

This project is for educational purposes.
