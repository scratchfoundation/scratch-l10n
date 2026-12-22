/**
 * @file
 * Freshdesk knowledge base folders left out of the help translation sync, shared by the push and the pulls.
 */

/**
 * Freshdesk folders whose articles are not sent to Transifex for translation, and whose translations are not
 * written back to Freshdesk. Their folder names are still translated, like every other folder's.
 *
 * - 4000040867 "Legal Documents" (Terms of Service, Privacy Policy, and the like): we don't publish
 *   translations of legal documents for now. This decision may be revisited.
 */
export const UNSYNCED_FOLDER_IDS: ReadonlySet<number> = new Set([4000040867])
