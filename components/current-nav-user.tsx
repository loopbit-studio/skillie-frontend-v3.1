import { unstable_rethrow } from "next/navigation"

import { getCurrentUser } from "@/lib/api/server"
import { NavUser } from "@/components/nav-user"

// Reads the session, so render it behind a <Suspense> boundary.
export async function CurrentNavUser() {
  let user
  try {
    user = await getCurrentUser()
  } catch (error) {
    unstable_rethrow(error) // the redirect to /login
    // Leave the user menu out instead of losing the whole dashboard.
    console.error(error)
    return null
  }
  return <NavUser user={user} />
}
