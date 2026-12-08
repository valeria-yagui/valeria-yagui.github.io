# valeria-yagui.github.io

My personal website: https://valeria-yagui.github.io

## Where things are

| What | Where |
|---|---|
| Home page (intro, about, projects grid, experience, contact) | `index.html` |
| Name, email, LinkedIn/GitHub usernames | `_config.yml` |
| Projects (one file each) | `_projects/` |
| Experience / education / certifications | `_data/experience.yml`, `_data/education.yml`, `_data/certifications.yml` |
| Profile photo | `assets/images/profile.jpg` |
| Project cover pictures | `assets/images/projects/` |
| Colours and fonts | top of `assets/css/style.css` |

## How to add a new project

1. Upload a cover picture to `assets/images/projects/` (JPG or PNG, about 1200×900 px, landscape 4:3).
2. In `_projects/`, click **Add file → Create new file**, name it e.g. `my-new-project.md`, and paste:

   ```
   ---
   title: My New Project
   repo: valeria-yagui/my-new-project
   image: /assets/images/projects/my-new-project.jpg
   summary: One sentence about what the project does.
   tags: [Python, SQL]
   order: 6
   ---
   ```

3. Commit. After 1–2 minutes the project appears on the home page, and its page shows the repository's README automatically.

- `repo` must match the repository name exactly (it's case-sensitive), and the repository must be public.
- `order` sets the position on the home page (1 = first).
- Anything you write below the second `---` appears on the project page above the README (optional).
