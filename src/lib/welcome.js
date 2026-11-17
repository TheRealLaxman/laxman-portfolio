const WELCOME_SESSION_KEY = 'laxman-portfolio-welcome-seen';

export function hasSeenWelcome() {
  if (typeof window === 'undefined') return true;

  try {
    return window.sessionStorage.getItem(WELCOME_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markWelcomeSeen() {
  if (typeof window === 'undefined') return;

  try {
    window.sessionStorage.setItem(WELCOME_SESSION_KEY, '1');
  } catch {
    return;
  }
}
