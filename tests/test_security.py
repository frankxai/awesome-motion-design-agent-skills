"""Keep the security audit in sync with the installable skills."""

from pathlib import Path
import unittest


class SkillAuditTests(unittest.TestCase):
    def test_every_skill_has_one_source_and_redistribution_record(self):
        root = Path(__file__).resolve().parents[1]
        skills = sorted(path.parent.name for path in root.glob("skills/*/SKILL.md"))
        audit = root / "SECURITY.md"
        self.assertTrue(audit.is_file(), "Missing SECURITY.md")
        rows = []
        for line in audit.read_text(encoding="utf-8").splitlines():
            if not line.startswith("| ["):
                continue
            source, license_id, redistribution, note = map(str.strip, line.strip("|").split("|"))
            name = source.split("]")[0][1:]
            self.assertEqual(source, f"[{name}](skills/{name}/SKILL.md)")
            self.assertTrue(license_id and redistribution)
            if "[OPEN]" in line:
                self.assertTrue(note)
            rows.append(name)
        self.assertCountEqual(rows, skills)
