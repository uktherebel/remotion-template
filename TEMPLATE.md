# AI Baby Generator master template

The animation choreography is locked in the React components. For a new video, replace the files in `public/assets` and edit `src/video-config.ts`.

## Fast workflow

1. Put the two parent images, three child results, and any optional brand assets in `public/assets`.
2. Change only the paths and copy in `src/video-config.ts`.
3. Run `npm run render`.
4. The video is written to `out/ai-baby-generator-preview.mp4`.

## Render from JSON instead

Edit `video-props.json`, then run `npm run render:config`. `video-props.example.json` is a clean backup of the default structure.

Empty `googlePlayBadge`, `appStoreBadge`, `leftArrow`, and `rightArrow` values use the built-in fallback artwork. Local paths are relative to `public`; HTTP(S) URLs also work.

The only intended timing controls are slider start, slider sweep duration, result hold duration, and CTA start. Hand motion and the parent-blend choreography remain locked.
