export const ANNOUNCEMENT_STORAGE_KEY = 'announcement:jubjub-english';

// Apply the dismissal before the first paint, even when entering through a post.
export const HIDE_ANNOUNCEMENT_SCRIPT = `try{if(localStorage.getItem('${ANNOUNCEMENT_STORAGE_KEY}'))document.documentElement.dataset.hideAnnouncement=''}catch(e){}`;
