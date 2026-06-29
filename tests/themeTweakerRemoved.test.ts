import { describe, expect, it } from 'vitest'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
const forbiddenPathFragments = [
  'features/theme-tweaker',
  'src/app/api/theme-tweaker',
]
const forbiddenText = /ThemeTweaker|Theme Tweaker|theme-tweaker|themetweaker|NEXT_PUBLIC_THEMETWEAKER|data-theme-tweaker|tt-highlight|tt-selected/
const scanTargets = [
  'src',
  'features',
  'supabase/local.env.example',
]

function listFiles(path: string): string[] {
  const absolutePath = join(root, path)

  if (!existsSync(absolutePath)) {
    return []
  }

  const stats = statSync(absolutePath)
  if (stats.isFile()) {
    return [absolutePath]
  }

  return readdirSync(absolutePath).flatMap((entry) => {
    const child = join(path, entry)
    const childAbsolutePath = join(root, child)
    const childStats = statSync(childAbsolutePath)

    if (childStats.isDirectory()) {
      return listFiles(child)
    }

    return [childAbsolutePath]
  })
}

describe('theme tweaker removal', () => {
  it('does not ship theme tweaker files, runtime references, or dependencies', () => {
    const activeFiles = scanTargets.flatMap(listFiles)
    const filesWithForbiddenPaths = activeFiles
      .map((file) => relative(root, file))
      .filter((file) => forbiddenPathFragments.some((fragment) => file.includes(fragment)))

    expect(filesWithForbiddenPaths).toEqual([])

    const filesWithForbiddenText = activeFiles
      .filter((file) => forbiddenText.test(readFileSync(file, 'utf8')))
      .map((file) => relative(root, file))

    expect(filesWithForbiddenText).toEqual([])

    const packageJson = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
    expect(packageJson.dependencies?.['react-colorful']).toBeUndefined()
    expect(packageJson.devDependencies?.['react-colorful']).toBeUndefined()
  })
})
