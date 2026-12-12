# Owlington Studio — development workspace

This branch isolates an offline-first video production experiment from the existing website. Do not modify the website or the existing production workflow.

## Local inputs

Place the separately delivered local preparation bundle in `studio/local/`. It is ignored by Git. Keep original art, scripts, audio and production manifests local; do not publish them or upload them to paid services without explicit authorization.

## Existing implementation

Read `../.claude/skills/nurmukasan-video-skills/SKILL.md`, especially section 11 and `timur/README.md`. The existing code-drawn pixel-art pipeline and its `vocab-60` and `hours-16` episodes are starting points, not a blank-slate rewrite. The existing render templates are coupled to higgsedit; audit how to replace the renderer locally. Preserve the visual and editorial conventions.

## Scope

First implement and verify a small local proof of concept with zero paid image/video calls. Reuse existing assets and timeline data, keep audio separate, and use local rendering. No web UI, production deployment, main-branch changes, external spend or publishing at this stage.
