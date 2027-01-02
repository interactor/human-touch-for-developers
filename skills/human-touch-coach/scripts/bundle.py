"""Pack the public lessons as references without registering nested skills."""
from pathlib import Path
import shutil
import sys

coach = Path(__file__).resolve().parents[1]
repo = coach.parents[1]
target = Path(sys.argv[1]).expanduser() / coach.name
target.mkdir(parents=True)
for file in ("SKILL.md", "NOTES.md"):
    shutil.copyfile(coach / file, target / file)
(target / "scripts").mkdir()
shutil.copyfile(coach / "scripts/notes.py", target / "scripts/notes.py")

index = (coach / "INDEX.md").read_text(encoding="utf-8")
index = index.replace("](../../", "](course/").replace("](../", "](course/skills/")
(target / "INDEX.md").write_text(index.replace("/SKILL.md", "/guide.md"), encoding="utf-8")

lessons = [
    "README.md", "LICENSE.md", "CONTRIBUTING.md", "curriculum.md", "english.md",
    "glossary.md", "modules.md", "reading-list.md", "templates.md", "week-1.md", "week-8.md", "acceptance.md",
    "learner-state/README.md", "learner-state/progress-template.md", "skills/README.md",
]
for name in (
    "tutor-protocol", "fast-thinking-slow-judgment", "conceptual-models",
    "user-interviews", "discovery-habits", "conversation-action", "positioning",
    "brand-judgment", "capstone-evidence",
):
    lessons.append(f"skills/{name}/SKILL.md")
for file in lessons:
    text = (repo / file).read_text(encoding="utf-8").replace("/SKILL.md", "/guide.md")
    # Keep the portable course text-only, without GitHub artwork or site navigation.
    if text.startswith("<!-- github-header -->"):
        title = "Human Touch for Developers" if file == "english.md" else "human-touch-for-developers"
        text = "# " + title + text.split("<!-- /github-header -->", 1)[1]
    if file == "skills/README.md":
        text = text.replace("skills/human-touch-coach/guide.md", "human-touch-coach/SKILL.md")
        text = text.replace("](human-touch-coach/guide.md)", "](../../SKILL.md)")
        text = text.replace("](human-touch-coach/", "](../../")
    if file == "english.md":
        text = text.replace("](skills/human-touch-coach/guide.md)", "](../SKILL.md)")
    dest = target / "course" / file.replace("/SKILL.md", "/guide.md")
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(text, encoding="utf-8")
