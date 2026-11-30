# Portfolio Maintenance Guide

This guide explains how your portfolio website is organised and gives step-by-step instructions for adding new designs, adding new projects, managing images/videos/CV files, and testing changes before publishing.

You do **not** need to edit React layout components to update your content—all personal details, technologies, designs, and projects live in dedicated files inside `src/data/`, and all media files live in `public/assets/`.

---

## A. Project Structure

```text
.
├── index.html                  # Page title, meta tags, and Google Fonts
├── package.json                # Dependencies and npm scripts (dev, build, lint)
├── vite.config.ts              # Vite build config (uses base: './' for GitHub Pages)
├── PORTFOLIO_GUIDE.md          # This guide
├── public/
│   └── assets/                 # All static files served directly by the website
│       ├── profile/            # Your profile photo (kaigu-profile.jpg)
│       ├── designs/            # Design cover thumbnails and full-size screen previews
│       ├── projects/           # Project cover images and app screenshots
│       ├── videos/             # Local MP4/WebM project demo videos
│       └── documents/          # Downloadable CV PDF (kaigu-cv.pdf)
└── src/
    ├── main.tsx                # App entry point (loads styles and mounts App)
    ├── App.tsx                 # Main page assembly connecting sections and modal
    ├── styles/
    │   └── index.css           # Tailwind CSS import, colour tokens, and panel styling
    ├── types/
    │   └── portfolio.ts        # TypeScript interfaces for profile, designs, projects & tech
    ├── data/                   # <-- EDIT THESE FILES TO UPDATE YOUR PORTFOLIO CONTENT
    │   ├── index.ts            # Combines and exports all portfolio data
    │   ├── profile.ts          # Name, About Me text, portrait path, CV path & social links
    │   ├── technologies.ts     # The 3 Technologies & Tools categories
    │   ├── designs.ts          # All entries shown in "My Designs"
    │   └── projects.ts         # All entries shown in "My Projects"
    ├── utils/
    │   ├── portfolioLogic.ts      # Helper functions for carousels, galleries & links
    │   └── portfolioLogic.test.ts # Automated tests checking data integrity & asset paths
    └── components/
        ├── layout/
        │   ├── Navbar.tsx           # Sticky top navigation bar & Download CV button
        │   └── ContactFooter.tsx    # "Let's Work Together!" contact panel & footer
        ├── sections/
        │   ├── HeroSection.tsx          # Top full-width "portfolio" banner
        │   ├── AboutPanel.tsx           # About Me bio and arched profile photo
        │   ├── TechnologiesSection.tsx  # Technologies & Tools 3-category display
        │   ├── DesignsSection.tsx       # "My Designs" horizontal gallery carousel
        │   └── ProjectsSection.tsx      # "My Projects" horizontal carousel
        └── shared/
            ├── DetailModal.tsx          # Full-size design preview lightbox & video modal
            ├── HorizontalCarousel.tsx   # Reusable horizontal scroll strip with arrows
            ├── PanelDecorations.tsx     # Abstract corner waves, sparkles & flourishes
            ├── SocialIcons.tsx          # LinkedIn, Behance, and GitHub SVG icons
            └── TechIcons.tsx            # Official-style SVG icons for Technologies & Tools
```

---

## B. How to Add a New Design

Follow these steps whenever you want to showcase a new Figma project or website design in the **My Designs** gallery:

1. **Save the design thumbnail**
   Export your cover image (PNG, JPG, or WebP) and save it in:
   `public/assets/designs/`
2. **Save full-size screenshots (optional but recommended)**
   Export the individual UI screens you want visitors to inspect in the preview modal and save them in the same folder:
   `public/assets/designs/`
3. **Name your image files cleanly**
   Use lowercase letters, numbers, and hyphens—no spaces or special characters.
   - Example cover: `public/assets/designs/gaming-store-cover.png`
   - Example screens: `public/assets/designs/gaming-store-screen-1.png`, `public/assets/designs/gaming-store-screen-2.png`
4. **Open the designs data file**
   Open `src/data/designs.ts`.
5. **Add a new design object to the `designs` array**
   Make sure the `id` is unique (never reuse an existing `id`). Set `isPlaceholderImage: false` once you provide a real thumbnail so it displays cleanly inside the studio preview frame.
6. **Paste your Figma URL**
   Inside `links`, set `figmaUrl` to your specific Figma file or prototype URL. This displays the **View on Figma** button inside the preview modal.
7. **Add an optional Behance or hosted website URL**
   Inside `links`:
   - Add `behanceUrl` to show a **View on Behance** button in the preview modal.
   - Add `websiteUrl` to show a **Live Website** button both on the card and in the preview modal.
   - Omit any link you do not need (or leave it as `''`) and its button will stay hidden.
8. **Add multiple preview images**
   Put all screen paths in the `previewImages` array in the order you want them displayed. When `previewImages` has 2 or more images, the preview modal automatically enables **Previous / Next arrows**, **Left / Right arrow keyboard navigation**, a **Screen X of Y** indicator, and a **clickable thumbnail strip**.
9. **Verify it in the browser**
   Start the dev server (`npm run dev`), check that the new card appears in the **My Designs** horizontal carousel, click the card (or **Preview Design**) to confirm the lightbox modal opens with all screens, and test the **View on Figma** / **Live Website** / **View on Behance** links.

### Complete Design Entry Example (`src/data/designs.ts`)

This matches the `DesignWorkItem` interface defined in `src/types/portfolio.ts`:

```ts
{
  id: 'gaming-ecommerce-app',
  title: 'Gaming e-commerce App',
  description:
    'Mobile shopping experience designed in Figma with game discovery, wishlist filtering, and streamlined checkout flows.',
  thumbnail: './assets/designs/gaming-store-cover.png',
  previewImages: [
    './assets/designs/gaming-store-screen-1.png',
    './assets/designs/gaming-store-screen-2.png',
    './assets/designs/gaming-store-screen-3.png',
  ],
  imageAlt: 'Gaming e-commerce App UI design screens created in Figma',
  tags: ['UI/UX', 'Mobile Design', 'Prototyping'],
  tools: ['Figma'],
  isPlaceholderImage: false,
  links: {
    figmaUrl: 'https://www.figma.com/design/YOUR_FILE_ID/Gaming-Ecommerce-App',
    behanceUrl: 'https://www.behance.net/gallery/YOUR_GALLERY_ID/Gaming-App',
    // websiteUrl: 'https://example.com', // Optional: uncomment if hosted live
  },
},
```

---

## C. How to Add a New Project

Follow these steps to add a new software development project to the **My Projects** carousel:

1. **Save the project cover image**
   Save your main screenshot or mockup inside:
   `public/assets/projects/`
   Example: `public/assets/projects/taskflow-cover.png`
2. **Save additional screenshots (optional)**
   If you want to show multiple app screens side by side (like GlycoSnap's two mobile screens), save them in `public/assets/projects/` as well.
   - If you only set `thumbnail` (and omit `screenshots`), the card displays one full-width cover image.
   - If you add 2+ images to `screenshots`, the card displays them side by side inside mobile/app frames.
3. **Open the projects data file**
   Open `src/data/projects.ts`.
4. **Add a new project object to the `projects` array**
   Give it a unique `id`, `title`, concise `description`, `thumbnail`, `imageAlt`, and `techStack` list.
5. **Paste the GitHub repository URL**
   Set `links.githubUrl` to the project's GitHub repo URL.
6. **Paste the live website URL**
   Set `links.liveWebsiteUrl` to the deployed website URL (omit or leave `''` if the project is not hosted online).
7. **Add a video demonstration URL (optional)**
   - **Local video**: Save an `.mp4` or `.webm` clip in `public/assets/videos/` and set `links.videoDemoUrl` to `'./assets/videos/your-demo.mp4'`. Clicking **Watch Demo** plays it directly inside the portfolio modal.
   - **External video**: Paste a YouTube, Vimeo, or Loom link (e.g. `'https://www.loom.com/share/...'`). Clicking **Watch Demo** opens it in a new tab.
   - **No video**: Omit `videoDemoUrl` or set it to `''` to hide the **Watch Demo** button.
8. **Verify it in the browser**
   Run `npm run dev` and confirm the project appears in the **My Projects** carousel, its images load cleanly, the carousel arrows scroll smoothly when multiple projects exist, and every link (**Live Website**, **GitHub**, **Watch Demo**) works as expected.

### Complete Project Entry Example (`src/data/projects.ts`)

This matches the `DevelopmentProjectItem` interface defined in `src/types/portfolio.ts`:

```ts
{
  id: 'taskflow-web-app',
  title: 'TaskFlow',
  description:
    'A responsive full-stack task management web application with real-time board updates and team collaboration.',
  thumbnail: './assets/projects/taskflow-cover.png',
  // Optional: include 2+ images to display screens side by side
  // screenshots: [
  //   './assets/projects/taskflow-board.png',
  //   './assets/projects/taskflow-mobile.png',
  // ],
  imageAlt: 'TaskFlow web application dashboard screenshot',
  techStack: ['React.js', 'JavaScript', 'FastAPI', 'PostgreSQL'],
  links: {
    liveWebsiteUrl: 'https://taskflow-demo.example.com',
    githubUrl: 'https://github.com/itsKaigu/taskflow',
    videoDemoUrl: './assets/videos/taskflow-demo.mp4',
  },
},
```

---

## D. How to Add and Link Assets

Because this website is configured for GitHub Pages (`base: './'` in `vite.config.ts`), **all local asset paths must start with `./assets/...`** (without `public/` at the beginning). Vite automatically serves everything inside `public/` at the root of the site.

### Exact Folder & Path Reference

| Asset Type | Where to Save the File | Path to Write in `src/data/*.ts` | Where It Is Configured |
| --- | --- | --- | --- |
| **Profile photo** | `public/assets/profile/kaigu-profile.jpg` | `'./assets/profile/kaigu-profile.jpg'` | `src/data/profile.ts` (`portraitImageUrl`) |
| **Design thumbnail** | `public/assets/designs/my-cover.png` | `'./assets/designs/my-cover.png'` | `src/data/designs.ts` (`thumbnail`) |
| **Design preview screens** | `public/assets/designs/my-screen-1.png` | `'./assets/designs/my-screen-1.png'` | `src/data/designs.ts` (`previewImages`) |
| **Project screenshots** | `public/assets/projects/my-app.png` | `'./assets/projects/my-app.png'` | `src/data/projects.ts` (`thumbnail` / `screenshots`) |
| **Video demonstrations** | `public/assets/videos/my-demo.mp4` | `'./assets/videos/my-demo.mp4'` | `src/data/projects.ts` (`links.videoDemoUrl`) |
| **CV document (PDF)** | `public/assets/documents/kaigu-cv.pdf` | `'./assets/documents/kaigu-cv.pdf'` | `src/data/profile.ts` (`cvPdfPath`) |

### Local Asset Path vs External URL

- **Local asset path** (starts with `./assets/...`):
  - Stored right inside your repository's `public/assets/` folder.
  - Bundled automatically into `dist/` when you run `npm run build` and always works on GitHub Pages.
  - Example: `'./assets/designs/glycosnap-website.png'`
- **External URL** (starts with `https://...`):
  - Hosted on another website (Figma, Behance, GitHub, YouTube, Loom, or your deployed app).
  - Used for outbound buttons (`figmaUrl`, `behanceUrl`, `websiteUrl`, `githubUrl`, `liveWebsiteUrl`) or hosted video demos.
  - Example: `'https://glycosnap.jhubafrica.com/'`

---

## E. How to Update Existing Content

- **Change a project or design description**:
  Open `src/data/projects.ts` or `src/data/designs.ts`, locate the entry by its `title`, and edit the `description` string.
- **Replace an image (profile photo, design cover, or project screenshot)**:
  - **Option 1 (simplest)**: Save the new file with the exact same filename in the same `public/assets/...` folder to overwrite the old one.
  - **Option 2**: Save the new file with a new filename in `public/assets/...` and update the path in `src/data/profile.ts`, `src/data/designs.ts`, or `src/data/projects.ts`. Delete the old unused image afterward.
- **Change a Figma, Behance, GitHub, or Live Website link**:
  Open `src/data/designs.ts` or `src/data/projects.ts` and replace the URL inside the entry's `links` object.
- **Add another screenshot to an existing design**:
  1. Save the new image in `public/assets/designs/` (e.g. `gems-screen-2.png`).
  2. Add `'./assets/designs/gems-screen-2.png'` to that design's `previewImages` array in `src/data/designs.ts`.
  3. Set `isPlaceholderImage: false` if you also replaced the placeholder `thumbnail`.
- **Update the video demonstration**:
  Replace `public/assets/videos/glycosnap-demo.mp4` (or add a new `.mp4` file and update `links.videoDemoUrl` in `src/data/projects.ts`). To temporarily hide the **Watch Demo** button, set `videoDemoUrl: ''`.
- **Update your CV PDF**:
  Replace `public/assets/documents/kaigu-cv.pdf` with your latest PDF. If you want visitors' downloaded file to have a new year in its name, update `cvFileName` in `src/data/profile.ts`.
- **Update Technologies & Tools**:
  Edit `src/data/technologies.ts`. If you add a brand-new technology whose `id` is not already in `TechIconId`, add its `id` in `src/types/portfolio.ts` and add its SVG icon in `src/components/shared/TechIcons.tsx`.
- **Remove an outdated design or project safely**:
  1. Delete the entire `{ ... },` entry from the array in `src/data/designs.ts` or `src/data/projects.ts`.
  2. Make sure the remaining entries still have valid commas between objects.
  3. Delete any unused image/video files that belonged only to that entry from `public/assets/`.
  4. Run `npm run lint` and `npm run build` to confirm there are no syntax errors.

---

## F. How to Run and Test the Website

All commands below match the actual scripts configured in `package.json`:

1. **Install dependencies** (first time or after pulling changes):
   ```bash
   npm install
   ```
2. **Start the local development server** (runs on `http://localhost:3000`):
   ```bash
   npm run dev
   ```
3. **Check TypeScript types for errors**:
   ```bash
   npm run lint
   ```
4. **Run automated portfolio data & asset checks**:
   ```bash
   npx --yes tsx --test src/utils/portfolioLogic.test.ts
   ```
   *(Checks that all local asset paths exist in `public/`, all design IDs are unique, and carousel/gallery logic works.)*
5. **Create a production build** (outputs to `dist/` for GitHub Pages):
   ```bash
   npm run build
   ```
6. **Preview the production build locally** (verify `dist/` before deploying):
   ```bash
   npm run preview
   ```
7. **Clean build output** (optional):
   ```bash
   npm run clean
   ```

---

## G. Troubleshooting

### 1. Images are not appearing (broken image or fallback placeholder shows)
- **Check the folder**: Confirm the image is saved inside `public/assets/...`, not `src/`.
- **Check the path prefix**: Use `'./assets/designs/my-image.png'` — do **not** include `public/` (wrong: `'./public/assets/...'`) and avoid leading `/` if deploying to a GitHub Pages subfolder.
- **Check exact spelling & letter case**: File names are case-sensitive on GitHub Pages (`MyImage.PNG` ≠ `myimage.png`). Stick to lowercase filenames.

### 2. Incorrect asset paths
- Run `npx --yes tsx --test src/utils/portfolioLogic.test.ts`. The asset existence test will immediately tell you the exact path that is missing on disk.

### 3. Broken external links (Figma, Behance, GitHub, Live Website)
- Make sure every external link begins with `https://` (otherwise the browser treats it as a relative path on your own domain).
- For Figma links, verify that the file's sharing permission is set to **Anyone with the link can view**.

### 4. Designs are not appearing in the carousel
- Verify you added the new object inside the exported `designs` array in `src/data/designs.ts` (before the closing `];`).
- Make sure every design has a **unique `id`**. Duplicate IDs can cause React rendering bugs.
- Refresh the page after saving (or restart `npm run dev` if file watching is disabled in your environment).

### 5. Preview modal is not opening or shows the wrong image
- Confirm the design card's `thumbnail` or `previewImages` paths are valid strings.
- If `previewImages` has entries, the modal displays `previewImages` first; if `previewImages` is empty (`[]`), the modal falls back to showing `thumbnail`.
- Press `Escape` or click the `×` button / dark backdrop to close the modal.

### 6. Videos are not loading
- Save local demos as `.mp4` (H.264 video codec) or `.webm` inside `public/assets/videos/`.
- Reference them as `'./assets/videos/your-demo.mp4'`.
- Keep video files reasonably sized (ideally under 25–50 MB) for GitHub repository limits; for larger walkthroughs, upload to YouTube or Loom and paste the `https://` link into `videoDemoUrl`.

### 7. Build errors after adding new entries
- Run `npm run lint` to see the exact file and line number causing the issue.
- Most common causes:
  - Missing comma `,` after a property or between objects in `designs.ts` / `projects.ts`.
  - Unclosed quote (for example using an apostrophe inside single quotes like `'It's'` — use double quotes `"It's"` or escape it as `'It\'s'`).
  - Missing a required field (`id`, `title`, `description`, `thumbnail`, `imageAlt`, `links`, plus `previewImages`/`tags` for designs or `techStack` for projects).
