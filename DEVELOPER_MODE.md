# HBT ANUJ — Self Developer Mode

## Current status

The website is a static GitHub Pages frontend (index.html) and uses a Cloudflare Worker for AI requests. The Worker currently has Workers AI and the HBT_MEMORY KV binding. Those bindings do not grant the Worker permission to edit this GitHub repository.

This repository includes a pull-request validation workflow as the first safety layer. It checks the syntax of inline JavaScript in index.html whenever a pull request targets main.

## Target workflow

1. The owner submits a code-change request in HBT ANUJ.
2. The backend validates the request and limits it to the configured repository.
3. The AI receives only the files needed for the requested task and proposes a structured patch.
4. The backend validates paths, rejects secrets and dangerous workflow changes, and applies the patch to a new branch.
5. GitHub Actions runs validation on the branch/pull request.
6. HBT ANUJ reports the proposed changes, validation result, and pull-request link.
7. A repository owner reviews and merges the pull request. The AI must not push directly to main, disable branch protection, or approve/merge its own changes.

## Required secure integration

A GitHub App must be created and installed on this repository only. Use the minimum permissions needed:

- Contents: read and write (to create a feature branch and commit changes)
- Pull requests: read and write (to open a pull request)
- Checks / Actions: read (to report validation status)

The GitHub App private key and installation identifier must be stored as Cloudflare Worker secrets/configuration, never in index.html, Git, browser storage, prompts, or chat messages. The Worker must use a repository allowlist and short-lived installation access tokens. Do not expose these credentials to the model.

## Safety requirements

- Never write directly to main.
- Never auto-merge or auto-deploy AI-generated changes.
- Use a new branch and pull request for every change request.
- Reject absolute paths, path traversal, binary files, secrets, and unapproved workflow/permission changes.
- Limit the number and size of files changed per request.
- Run validation before presenting a change as ready.
- Keep an audit record of request, branch, changed paths, commit, and test result.
- Provide a rollback path by reverting the pull request/commit.

## What is not enabled yet

The GitHub App credentials and Worker-side GitHub integration are not configured. Therefore, the current AI cannot yet commit code changes by itself. The new validation workflow is only the foundation; it does not claim to provide automatic code editing until the secure GitHub integration is installed and tested.