# Publishing Platekit

Publish a GitHub release to publish the library to npm. There is no local publishing or tag-push step. The public docs have a separate GitHub Pages workflow.

## Create a release

Once the workflow and npm authentication are configured:

1. Open the repository's **Releases → Draft a new release** page.
2. Choose the code to release, usually `main`, and create a new tag such as `v0.1.1` in GitHub.
3. Add release notes and click **Publish release**.

The `publish.yml` workflow checks out that release's code, installs the pinned Bun version, sets the package version from the release tag, runs checks, builds the library, verifies its contents, and publishes it to npm. The version change happens only in the runner; you do not need to edit `package.json` or commit a version bump first.

A draft does not publish anything. A tag push by itself does not publish anything. The workflow runs on `release.published`. See [GitHub's release event](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#release).

Stable releases such as `v0.1.0` publish under npm's `latest` tag. For a prerelease, use a tag such as `v0.2.0-beta.1` and select **Set as a pre-release** in GitHub; the package publishes under `next`. The workflow rejects mismatches between the version and the GitHub prerelease setting. Build metadata in version tags is not supported.

## Visual release notes

Use a full, trusted clone with the release tags, installed dependencies, npm and Chrome. Set `CHROME_BIN` to a Chromium executable if needed. The generator imports historical components from Git archives under `.platekit-dev/releases/` and uses the current toolchain for both sides. It leaves the current checkout and index in place. Commit the intended library changes first. Uncommitted files are excluded from the measurements.

1. Add optional prose, examples and featured design keys in `tools/release/notes/v0.4.0.json`. Each featured key must exist on both sides. Without a notes file the generator supplies a basic introduction.
2. Generate a preview using the previous release and a candidate commit. For example, run `bun run release:showcase --from=v0.3.0 --to=HEAD --version=v0.4.0`. Add `--replace` to remeasure and replace an existing report. For copy, layout or interaction edits alone, use `bun run release:showcase --render --version=v0.4.0` to reuse the frozen measurements and images.
3. Review the [local preview](http://localhost:3001/releases/v0.4.0/) with `mise run dev`. Check the samples, upgrade advice, verification claims, version, commit range and image captions. Run `mise run check`, `bun run check:package` and `bun run build:site --base /platekit/`.
4. Commit the version directory under `site/public/releases/`, the notes source, `site/src/latest-release.json` and `site/src/coverage.json`. The Pages workflow deploys these assets from main. Check the deployed page and images before using `release-notes.md` as the GitHub release body. The Markdown uses absolute Pages URLs. Keep the release in draft while reviewing the preview.
5. Once the intended tag exists locally, compare the two tags with `bun run release:showcase --from=v0.3.0 --to=v0.4.0 --replace`. Review the final diff, commit the updated report to main and use the refreshed Markdown without the preview label. Generating a report never tags, publishes or uploads anything.

The static timeline includes the target and version tags reachable from it. It uses a single registration per design and the fonts from each revision. Images are 920 × 460 lossless WebP renders. Older releases without a design have no frame. The current metadata maps each design to its historical filename. Check that mapping when renaming components.

The report estimates the package via offline `npm pack --dry-run` with the release version applied. Bundles use minified browser ESM with React external. Individual component sizes each include shared code. The full dispatcher and lazy entry are measured separately, with dynamically requested chunks excluded from the lazy entry. Timings are medians of seven warm server renders on the recording machine. Use the image pairs to check appearance and the JSON download to reproduce the tables.

## Configure trusted publishing

The initial `platekit@0.1.0` release was published locally. Subsequent releases use GitHub Actions with OIDC authentication.

With an npm account that has write access to `platekit` and two-factor authentication enabled, run:

```sh
npx --yes npm@11.19.1 trust github platekit --repo jonnii/platekit --file publish.yml --allow-publish
npx --yes npm@11.19.1 trust list platekit
```

Complete npm's authentication prompt. These commands use a version supporting the current trust configuration flags without upgrading your global npm installation. See [npm trust](https://docs.npmjs.com/cli/v11/commands/npm-trust/).

Alternatively, add a trusted publisher in the [npm package settings](https://www.npmjs.com/package/platekit/access):

| Field | Value |
| --- | --- |
| Provider | GitHub Actions |
| Organization or user | `jonnii` |
| Repository | `platekit` |
| Workflow filename | `publish.yml` |
| Environment | Leave empty |
| Allowed actions | Allow direct `npm publish` |

The workflow uses OIDC authentication with no stored npm token. It has the required `id-token: write` permission and uses Node 24 with an npm version supporting trusted publishing. No `NPM_TOKEN` secret is needed. See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).

Commit and push the workflow before creating the next GitHub release from `main`. Use a new version such as `v0.1.1` to verify publishing through Actions; rerunning the original `v0.1.0` workflow cannot overwrite the package already on npm.

## Checks and retries

`bun run check` runs typechecks, oxlint, and tests. `bun run check:package` rebuilds the library and verifies the publication boundary, all 51 state exports, and font assets/licenses against the pinned checksums. Only `dist/`, package metadata, README, and LICENSE are included. The optional font stylesheet and redistributable fonts ship under `dist/` with their own attribution and licenses; development tools, sites, reference images, and unverified font assets are excluded.

If publishing fails before npm accepts the version, fix the configuration and rerun the failed workflow from the Actions tab. Published versions cannot be overwritten. If a version already exists, use a new release tag for changes.
