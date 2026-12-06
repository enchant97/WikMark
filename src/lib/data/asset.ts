import path from "node:path";
import * as fs from "node:fs/promises";
import { isValidAssetSlugFull, isValidAssetSlugPart, isValidPageSlugFull, } from "@/lib/helpers";
import { AppError, AppErrorCode } from "@/lib/errors";
import { doesDirExist, getFullPath, isPathIndex } from "./helpers";

/**
 * Create a new asset under given parent page slug.
 *
 * - Parent slug will be created if does not exist
 * - Performs slug validation
 */
export async function createAsset(parentSlug: string, slug: string, rawContent: Blob) {
  if (!isValidPageSlugFull(parentSlug, { allowIndex: true })) {
    throw new AppError(`invalid slug given: '${parentSlug}'`, AppErrorCode.Validation)
  } else if (!isValidAssetSlugPart(slug)) {
    throw new AppError(`invalid slug given: '${slug}'`, AppErrorCode.Validation)
  }
  const parentFullPath = getFullPath(parentSlug)
  const fullPath = `${parentFullPath}/${slug}`
  await fs.mkdir(parentFullPath, { recursive: true })
  try {
    await fs.writeFile(fullPath, await rawContent.bytes(), { flag: "wx" })
  }
  catch (err) {
    if (err.code === "EEXIST") {
      throw new AppError(
        `asset already exists with that slug: ${slug}`,
        AppErrorCode.Conflict,
        { cause: err })
    }
  }
}

/**
 * Delete an asset.
 *
 * - Prevents page deletion
 * - Performs slug validation
 */
export async function deleteAsset(fullSlug: string) {
  if (!isValidAssetSlugFull(fullSlug)) {
    throw new AppError(`invalid slug given: '${fullSlug}'`, AppErrorCode.Validation)
  }
  const fullPath = getFullPath(fullSlug)
  if (path.extname(fullPath) === ".md") {
    throw new AppError(`cannot delete pages: ${fullSlug}`, AppErrorCode.Validation)
  }
  await fs.rm(fullPath, { force: true })
}

/**
 * Get a readable file handle of raw file content from given slug.
 *
 * - Expects a slug with extension
 * - Can return raw markdown by using `.md`
 * - Performs slug validation
 */
export async function getRawContentFile(fullSlug: string) {
  if (!isValidAssetSlugFull(fullSlug)) {
    throw new AppError(`invalid slug given: '${fullSlug}'`, AppErrorCode.Validation)
  }
  const fullPath = getFullPath(fullSlug)
  try {
    return await fs.open(fullPath, "r")
  } catch (err) {
    if (err.code === "ENOENT") {
      if (path.extname(fullPath) === ".md") {
        if (
          isPathIndex(fullPath) ||
          await doesDirExist(path.join(path.dirname(fullPath), path.basename(fullPath, ".md")))
        ) {
          return null
        }
      }
      throw new AppError(
        `given asset slug does not exist: '${fullSlug}'`,
        AppErrorCode.NotFound,
        { cause: err })
    }
    throw err
  }
}
