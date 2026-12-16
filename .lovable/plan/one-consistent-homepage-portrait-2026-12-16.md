# One Consistent Homepage Portrait

## Goal
Replace the homepage portrait with Erick's approved cowboy-hat photograph. Keep one final image file and one displayed portrait, with the same appearance on phones, desktops, and repeat visits.

## Confirmed findings
- The homepage currently uses a picture element with separate AVIF, WebP, mobile, and fallback image references.
- Inspected files contain different portraits, not simply different resolutions of one photograph.
- The inspected mobile and fallback files have different aspect ratios. The current image declares yet another width-to-height ratio.
- The homepage image preload references the existing multi-image set separately from the displayed image.
- Erick selected the outdoor solo photograph, Erick_for_hire.JPG.

## Implementation
1. Prepare one optimized WebP file from the approved original. Preserve the full hat, face, and natural appearance, using the existing square composition without AI retouching. Choose compression and resolution after checking image quality and file size.
2. Store that single file as a Lovable asset with a descriptive, new filename and one committed asset pointer. Keep the original upload as source material, not a second app image.
3. Replace the homepage picture and its competing sources with one image referencing the approved asset. Declare matching square dimensions to reserve space before it loads. Retain existing rounded corners, shadow, image priority, and surrounding page content.
4. Update the homepage preload to the exact same asset URL and image type. Remove its old source-set references, preventing a separate portrait from being fetched as the priority image.
5. Search all homepage portrait paths and remove obsolete hero-only image files and references once confirmed unused. Leave About-page photographs and social metadata outside this change. Do not delete shared CDN assets used by older published versions.
6. Check preview and published-site caching behavior. Use the new immutable asset URL to avoid reusing an old portrait URL. If a returning visitor still receives an old page, confirm the cause before proposing any cache or service-worker change; do not promise this fixes every historical cache.

## Verification
- Check the homepage in a desktop browser and a narrow phone viewport, including high-density display settings.
- Confirm exactly one homepage portrait is rendered and the same image URL remains selected after resizing, reloading, and navigating away and back.
- Visually inspect the hat, face, crop, and credentials badge for clipping or overlap.
- Confirm the preload and displayed image share one URL and no obsolete hero-image requests occur.
- Check the latest build result and image transfer size. A new live PageSpeed score requires publishing and a fresh measurement; do not predict a score.

## Scope
No changes to homepage wording, forms, AI chat, About-page images, or other site features. No generated portrait and no new image-format or mobile alternatives.
