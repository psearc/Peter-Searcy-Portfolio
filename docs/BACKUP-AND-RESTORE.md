# Original portfolio backup

Original commit `bbecc3ba6a4387f8ebc2b7de35448f00a4df5022`.

Immutable backup branch
https://github.com/psearc/Peter-Searcy-Portfolio/tree/backup-original-portfolio-2026

Development branch
https://github.com/psearc/Peter-Searcy-Portfolio/tree/portfolio-v2

Downloadable backup
https://chatgpt.com/library?file_id=libfile_e75b06a910d081919f9e9b864d6b8146&account_id=personal

The ZIP contains exact tracked website files, original editable source, fonts, images, audio, build scripts, project context, restoration instructions and a SHA-256 manifest. Git internals, installed dependencies, Python caches and logs are excluded. Every tracked file was compared with the original Git commit, and every archive entry was checked against its manifest before any V2 editing.

## Preview the original

Extract the ZIP into a new directory. Run `python3 -m http.server 8765 --directory website` there. Visit http://localhost:8765/.

## Restore through Git

Create a separate working branch using `git switch -c restore-original bbecc3ba6a4387f8ebc2b7de35448f00a4df5022`. This recreates the exact original tracked website. The current live main branch remains unchanged during V2 review.

If V2 is approved and deployed later, restore through a reviewed commit that puts the original website tree back and removes V2-only public pages. Obtain Peter's approval before deploying. Do not force-push, reset shared history or modify the backup branch.

The backup's source-build files are archival. The `website/` directory is the byte-exact restoration source and runs without a build step.
