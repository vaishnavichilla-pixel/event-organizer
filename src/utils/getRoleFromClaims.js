export const getRoleFromClaims = async (user, forceRefresh = false) => {
  const tokenResult = await user.getIdTokenResult(forceRefresh); // force refresh if needed
  console.log("🔍 Custom Claims:", tokenResult.claims); // check in console
  return tokenResult.claims.role || null;
};
