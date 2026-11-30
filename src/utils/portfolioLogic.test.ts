import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioData } from '../data';
import {
  deduplicateDesignTags,
  getAllTechNames,
  getCarouselScrollState,
  getNextGalleryIndex,
  getNextScrollLeft,
  hasNonEmptyUrl,
  isLocalVideoAsset,
  resolveDesignGalleryImages,
  resolveProjectImages,
} from './portfolioLogic';

test('portfolioData strictly excludes KNBS, education, certifications, and experience', () => {
  const serialized = JSON.stringify(portfolioData).toLowerCase();
  assert.equal(serialized.includes('knbs'), false);
  assert.equal(serialized.includes('bureau of statistics'), false);
  assert.equal(serialized.includes('helpdesk'), false);
  assert.equal('education' in portfolioData, false);
  assert.equal('certifications' in portfolioData, false);
  assert.equal('experience' in portfolioData, false);
});

test('About Me uses the exact updated introduction and organised profile asset paths', () => {
  assert.equal(
    portfolioData.profile.portraitImageUrl,
    './assets/profile/kaigu-profile.jpg'
  );
  assert.equal(
    portfolioData.profile.cvPdfPath,
    './assets/documents/kaigu-cv.pdf'
  );
  assert.ok(portfolioData.profile.aboutText.trim().length > 40);
  const lowerAbout = portfolioData.profile.aboutText.toLowerCase();
  assert.equal(lowerAbout.includes('computer science'), false);
  assert.equal(/\bai\b/.test(lowerAbout), false);
  assert.equal(/\bml\b/.test(lowerAbout), false);
  assert.equal(lowerAbout.includes('machine learning'), false);
});

test('Technologies & Tools includes strictly 3 categories and 18 requested technologies', () => {
  const groupLabels = portfolioData.techGroups.map((g) => g.label);
  assert.deepEqual(groupLabels, [
    'Frontend & Mobile',
    'Backend & Databases',
    'Tools & Design',
  ]);

  assert.deepEqual(
    portfolioData.techGroups[0].items.map((t) => t.name),
    ['React.js', 'JavaScript', 'HTML', 'CSS', 'Flutter', 'Dart']
  );
  assert.deepEqual(
    portfolioData.techGroups[1].items.map((t) => t.name),
    ['Python', 'FastAPI', 'Flask', 'Node.js', 'PostgreSQL', 'MySQL', 'Firebase']
  );
  assert.deepEqual(
    portfolioData.techGroups[2].items.map((t) => t.name),
    ['Git', 'Docker', 'Postman', 'Figma', 'Blender']
  );

  const names = getAllTechNames(portfolioData.techGroups);
  assert.equal(names.length, 18);
});

test('My Designs preserves GlycoSnap Website, Gaming e-commerce App, and GEMS App with unique IDs', () => {
  assert.equal(portfolioData.designs.length, 3);
  const ids = portfolioData.designs.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length, 'Every design must have a unique id');

  const glycoDesign = portfolioData.designs.find(
    (d) => d.id === 'glycosnap-website-design'
  );
  assert.ok(glycoDesign);
  assert.equal(glycoDesign.title, 'GlycoSnap Website');
  assert.equal(glycoDesign.links.websiteUrl, 'https://glycosnap.jhubafrica.com/');
  assert.equal(glycoDesign.thumbnail, './assets/designs/glycosnap-website.png');

  assert.ok(
    portfolioData.designs.some((d) => d.title === 'Gaming e-commerce App')
  );
  assert.ok(portfolioData.designs.some((d) => d.title === 'GEMS App'));
});

test('My Projects preserves GlycoSnap links, tech stack, video demo, and screenshots', () => {
  const glycosnap = portfolioData.projects.find((p) => p.id === 'glycosnap');
  assert.ok(glycosnap);
  assert.deepEqual(glycosnap.techStack, [
    'Flutter',
    'Python',
    'FastAPI',
    'YOLOv8',
    'Supabase',
    'Scikit-learn',
  ]);
  assert.equal(glycosnap.thumbnail, './assets/projects/glycosnap-food-scan.png');
  assert.deepEqual(glycosnap.screenshots, [
    './assets/projects/glycosnap-food-scan.png',
    './assets/projects/glycosnap-home.png',
  ]);
  assert.equal(
    glycosnap.links.liveWebsiteUrl,
    'https://glycosnap.jhubafrica.com/'
  );
  assert.equal(glycosnap.links.githubUrl, 'https://github.com/kaigu11');
  assert.equal(
    glycosnap.links.videoDemoUrl,
    './assets/videos/glycosnap-demo.mp4'
  );
});

test('All local asset paths referenced in portfolioData exist inside public/', () => {
  const localPaths: string[] = [
    ...(portfolioData.profile.portraitImageUrl
      ? [portfolioData.profile.portraitImageUrl]
      : []),
    portfolioData.profile.heroPortraitImageUrl,
    portfolioData.profile.cvPdfPath,
    ...portfolioData.designs.flatMap((d) => [d.thumbnail, ...d.previewImages]),
    ...portfolioData.projects.flatMap((p) => [
      p.thumbnail,
      ...(p.screenshots ?? []),
      ...(p.links.videoDemoUrl?.startsWith('./') ? [p.links.videoDemoUrl] : []),
    ]),
  ].filter((p) => p.startsWith('./'));

  assert.ok(localPaths.length > 0);
  for (const relPath of localPaths) {
    const diskPath = path.resolve(
      process.cwd(),
      'public',
      relPath.replace(/^\.\//, '')
    );
    assert.equal(
      fs.existsSync(diskPath),
      true,
      `Expected asset file to exist at ${diskPath}`
    );
  }
});

test('Verified social and contact links match exact user URLs', () => {
  assert.equal(
    portfolioData.profile.socials.linkedin,
    'https://www.linkedin.com/in/ann-kaigu-0604b924b/'
  );
  assert.equal(
    portfolioData.profile.socials.behance,
    'https://www.behance.net/annkaigu'
  );
  assert.equal(
    portfolioData.profile.socials.github,
    'https://github.com/itsKaigu'
  );
  assert.equal(portfolioData.profile.email, 'annkaigu@gmail.com');
  assert.equal(
    portfolioData.profile.githubPagesUrl,
    'https://itskaigu.github.io/'
  );
});

test('URL, video, carousel, gallery, project image, and tag deduplication helpers work cleanly', () => {
  assert.equal(hasNonEmptyUrl('https://github.com/itsKaigu'), true);
  assert.equal(hasNonEmptyUrl(''), false);
  assert.equal(hasNonEmptyUrl('   '), false);
  assert.equal(hasNonEmptyUrl(undefined), false);

  assert.equal(isLocalVideoAsset('./assets/videos/glycosnap-demo.mp4'), true);
  assert.equal(isLocalVideoAsset('https://youtu.be/example'), false);
  assert.equal(isLocalVideoAsset(''), false);

  assert.deepEqual(getCarouselScrollState(0, 480, 860), {
    canScrollLeft: false,
    canScrollRight: true,
    hasOverflow: true,
  });
  assert.deepEqual(getCarouselScrollState(380, 480, 860), {
    canScrollLeft: true,
    canScrollRight: false,
    hasOverflow: true,
  });
  assert.equal(getNextScrollLeft(0, 288, 'right', 380), 288);
  assert.equal(getNextScrollLeft(200, 288, 'left', 380), 0);

  assert.deepEqual(
    resolveDesignGalleryImages({
      thumbnail: './assets/designs/cover.png',
      previewImages: ['./assets/designs/screen-1.png', './assets/designs/screen-2.png'],
    }),
    ['./assets/designs/screen-1.png', './assets/designs/screen-2.png']
  );
  assert.deepEqual(
    resolveDesignGalleryImages({
      thumbnail: './assets/designs/cover.png',
      previewImages: [],
    }),
    ['./assets/designs/cover.png']
  );

  assert.deepEqual(
    resolveProjectImages({
      thumbnail: './assets/projects/cover.png',
      screenshots: ['./assets/projects/s1.png', './assets/projects/s2.png'],
    }),
    ['./assets/projects/s1.png', './assets/projects/s2.png']
  );
  assert.deepEqual(
    resolveProjectImages({
      thumbnail: './assets/projects/cover.png',
    }),
    ['./assets/projects/cover.png']
  );

  assert.deepEqual(
    deduplicateDesignTags(['UI/UX', 'Figma', 'Prototyping'], ['Figma']),
    ['UI/UX', 'Prototyping']
  );

  assert.equal(getNextGalleryIndex(0, 3, 'next'), 1);
  assert.equal(getNextGalleryIndex(2, 3, 'next'), 0);
  assert.equal(getNextGalleryIndex(0, 3, 'prev'), 2);
});
