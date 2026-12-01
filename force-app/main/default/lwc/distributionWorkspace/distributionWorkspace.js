import { LightningElement } from 'lwc';

const THEME_STORAGE_KEY = 'distribution-intelligence.theme';
const DEFAULT_THEME = 'light';

export default class DistributionWorkspace extends LightningElement {
    theme = DEFAULT_THEME;

    connectedCallback() {
        try {
            const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
            this.theme = savedTheme === 'dark' ? 'dark' : DEFAULT_THEME;
        } catch {
            // Retain the in-memory selection if browser storage is unavailable.
        }
    }

    handleThemeChange(event) {
        const { theme } = event.detail;
        if (theme !== 'light' && theme !== 'dark') {
            return;
        }

        this.theme = theme;
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // The current workspace can still switch themes.
        }
    }
}
