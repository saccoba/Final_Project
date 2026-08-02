export function getUserId() {
  let userId = localStorage.getItem('community-user-id')

  if (!userId) {
    userId = crypto.randomUUID()
    localStorage.setItem('community-user-id', userId)
  }

  return userId
}

export function getShortUserId() {
  return getUserId().slice(0, 8)
}