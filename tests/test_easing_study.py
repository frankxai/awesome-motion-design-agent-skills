from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]


class EasingStudyTests(unittest.TestCase):
    def test_readme_links_to_local_study_and_capture(self):
        readme = (ROOT / "README.md").read_text()
        for name in ("index.html", "preview.webp", "remotion-landscape.mp4", "README.md"):
            target = f"examples/easing-study/{name}"
            self.assertIn(f"]({target})", readme)
            self.assertTrue((ROOT / target).is_file())
