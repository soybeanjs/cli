import { versionBump, type VersionBumpRelease } from 'bumpp';

export async function release(
  execute = 'pnpm soy changelog',
  push = true,
  releaseVersion?: VersionBumpRelease
) {
  return versionBump({
    files: ['**/package.json', '!**/node_modules'],
    execute,
    all: true,
    tag: true,
    commit: 'chore(projects): release v%s',
    push,
    release: releaseVersion,
    confirm: releaseVersion === undefined ? undefined : false
  });
}
