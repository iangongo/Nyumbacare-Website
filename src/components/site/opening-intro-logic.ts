export function shouldPlayOpeningIntro(
  hasPlayedThisSession: boolean,
  prefersReducedMotion: boolean,
) {
  return !hasPlayedThisSession && !prefersReducedMotion;
}