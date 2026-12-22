/**
 * Where the CLI lives in public: the npm name (under the company's `epox-ai` npm org; the workspace
 * package stays `@epox/cli`) and the public source repo. Read by `prepare-publish.mjs` and
 * `scripts/build-public-agents-repo.mjs`, so the two can't disagree.
 */
export const NPM_NAME = '@epox-ai/cli';
export const PUBLIC_REPO = 'https://github.com/epox-ai/cli';
