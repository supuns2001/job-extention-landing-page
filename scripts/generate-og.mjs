import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const root = process.cwd();

const frauncesBold = fs.readFileSync(
  path.join(root, 'node_modules/@fontsource/fraunces/files/fraunces-latin-700-normal.woff'),
);
const dmSansRegular = fs.readFileSync(
  path.join(root, 'node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff'),
);
const dmSansMedium = fs.readFileSync(
  path.join(root, 'node_modules/@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff'),
);
const dmSansBold = fs.readFileSync(
  path.join(root, 'node_modules/@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff'),
);

const sites = ['TopJobs.lk', 'Xpress.jobs', 'Rooster.jobs', 'TimesJobs.lk', 'Jobseeker.lk'];

const bellIcon = {
  type: 'svg',
  props: {
    width: 30,
    height: 30,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#fbf8ef',
    strokeWidth: 2.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    children: [
      { type: 'path', props: { d: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' } },
      { type: 'path', props: { d: 'M10.3 21a1.94 1.94 0 0 0 3.4 0' } },
    ],
  },
};

const smallBellIcon = {
  type: 'svg',
  props: {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#fbf8ef',
    strokeWidth: 2.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    children: [
      { type: 'path', props: { d: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' } },
      { type: 'path', props: { d: 'M10.3 21a1.94 1.94 0 0 0 3.4 0' } },
    ],
  },
};

const ogTree = {
  type: 'div',
  props: {
    style: {
      width: '1200px',
      height: '630px',
      display: 'flex',
      flexDirection: 'row',
      backgroundColor: '#fbf8ef',
      fontFamily: 'DM Sans',
      color: '#2e251d',
    },
    children: [
      // Left cream pane (740px)
      {
        type: 'div',
        props: {
          style: {
            width: '740px',
            height: '630px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#fbf8ef',
            padding: '56px 52px 56px 64px',
          },
          children: [
            // Logo row
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                },
                children: [
                  {
                    type: 'div',
                    props: {
                      style: {
                        width: '56px',
                        height: '56px',
                        borderRadius: '14px',
                        backgroundColor: '#8f7760',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                      children: bellIcon,
                    },
                  },
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontFamily: 'Fraunces',
                        fontSize: '30px',
                        fontWeight: 700,
                        color: '#2e251d',
                      },
                      children: 'Job Alert LK',
                    },
                  },
                ],
              },
            },

            // Badge
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  marginTop: '34px',
                },
                children: [
                  {
                    type: 'div',
                    props: {
                      style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        backgroundColor: '#f3ecd4',
                        border: '1.5px solid #cbbf9c',
                        borderRadius: '999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: '#5a4636',
                      },
                      children: [
                        {
                          type: 'div',
                          props: {
                            style: {
                              width: '9px',
                              height: '9px',
                              borderRadius: '999px',
                              backgroundColor: '#9e9b77',
                            },
                          },
                        },
                        'FOR SRI LANKAN JOB SEEKERS',
                      ],
                    },
                  },
                ],
              },
            },

            // Headline
            {
              type: 'div',
              props: {
                style: {
                  marginTop: '24px',
                  fontFamily: 'Fraunces',
                  fontSize: '56px',
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: '-0.02em',
                  color: '#2e251d',
                },
                children: 'Never miss your dream job in Sri Lanka again.',
              },
            },

            // Subtitle
            {
              type: 'div',
              props: {
                style: {
                  marginTop: '22px',
                  fontSize: '20px',
                  fontWeight: 500,
                  lineHeight: 1.45,
                  color: '#5f5648',
                },
                children:
                  'Free Chrome, Brave & Edge extension · Zero sign-up · 100% privacy-first',
              },
            },
          ],
        },
      },

      // Right sand pane (460px)
      {
        type: 'div',
        props: {
          style: {
            width: '460px',
            height: '630px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#e6ddbe',
            borderLeft: '2px solid #cbbf9c',
            padding: '48px 36px',
            gap: '20px',
          },
          children: [
            // White card with watched sites
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid #cbbf9c',
                  borderRadius: '20px',
                  padding: '24px',
                },
                children: [
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontSize: '13px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: '#6b6849',
                      },
                      children: 'WATCHED EVERY 15 MINUTES',
                    },
                  },
                  {
                    type: 'div',
                    props: {
                      style: {
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '10px',
                        marginTop: '16px',
                      },
                      children: sites.map((site) => ({
                        type: 'div',
                        props: {
                          style: {
                            backgroundColor: '#f3ecd4',
                            border: '1px solid #cbbf9c',
                            borderRadius: '10px',
                            padding: '8px 14px',
                            fontSize: '15px',
                            fontWeight: 700,
                            color: '#4a4034',
                          },
                          children: site,
                        },
                      })),
                    },
                  },
                ],
              },
            },

            // Dark desktop notification preview
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  backgroundColor: '#2e251d',
                  border: '1.5px solid #5a4636',
                  borderRadius: '18px',
                  padding: '18px 20px',
                },
                children: [
                  {
                    type: 'div',
                    props: {
                      style: {
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        backgroundColor: '#8f7760',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      },
                      children: smallBellIcon,
                    },
                  },
                  {
                    type: 'div',
                    props: {
                      style: {
                        display: 'flex',
                        flexDirection: 'column',
                      },
                      children: [
                        {
                          type: 'div',
                          props: {
                            style: {
                              fontSize: '13px',
                              fontWeight: 500,
                              color: '#e6ddbe',
                            },
                            children: 'New match · TopJobs.lk',
                          },
                        },
                        {
                          type: 'div',
                          props: {
                            style: {
                              marginTop: '4px',
                              fontSize: '16px',
                              fontWeight: 700,
                              color: '#ffffff',
                            },
                            children: 'React Developer — View & Apply',
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    ],
  },
};

const svg = await satori(ogTree, {
  width: 1200,
  height: 630,
  fonts: [
    { name: 'Fraunces', data: frauncesBold, weight: 700, style: 'normal' },
    { name: 'DM Sans', data: dmSansRegular, weight: 400, style: 'normal' },
    { name: 'DM Sans', data: dmSansMedium, weight: 500, style: 'normal' },
    { name: 'DM Sans', data: dmSansBold, weight: 700, style: 'normal' },
  ],
});

const outPath = path.join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);
const stat = fs.statSync(outPath);
console.log(`Generated ${outPath} (1200x630, ${(stat.size / 1024).toFixed(1)} kB)`);
