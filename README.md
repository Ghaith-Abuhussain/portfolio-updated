# Ghaith Abu Hussain Portfolio

This project is a static, data-driven portfolio for Ghaith Abu Hussain, focused on Android, POS systems, embedded software, IoT, backend APIs, and machine learning projects.

The website includes:

- About me
- Experience and skills
- Education
- Projects
- Resume
- Contact

Open `index.html` in a browser or serve the folder with a simple local server.

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing Content

Most content is stored in `assets/portfolio-data.js`.

To add a new experience, append an object to the `experience` array.

To add a new education entry, append an object to the `education` array. Coursework items live in `educationCourses`.

To add a new project, append an object to the `projects` array:

```js
{
  slug: "project-name",
  title: "Project Name",
  category: "Android",
  period: "01/2026 - Present",
  location: "City, Country",
  url: "https://example.com",
  image: "assets/images/android.png",
  summary: "Short project summary.",
  technologies: ["Kotlin", "Android", "REST API"]
}
```

Each project automatically gets a details page at `project-detail.html?id=project-name`. Add optional `details` and `gallery` fields to show deeper case-study content.

Shared layout logic lives in `assets/site.js`, and styling lives in `assets/styles.css`.

## Assets

- Images from the old portfolio are in `assets/images`.
- Project-specific images and videos are in `assets/project-media`, grouped by project slug.
- The combined downloadable resume is `assets/resumes/Ghaith-AbuHussain-Resume.pdf`.
- The original source resumes are also kept in `assets/resumes`.
- Education logos are in `assets/images`, and the ITMO Young Scientists Congress certificate is in `assets/certificates`.

## Python starter

The original Python starter agent is still available under `src/agent`.

Run its tests with:

```bash
PYTHONPATH=src python3 -m unittest discover -s tests -q
```
