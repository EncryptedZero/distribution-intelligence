import { api, LightningElement } from 'lwc';

export default class ThemeToggle extends LightningElement {
    @api theme = 'light';

    get lightSelected() {
        return this.theme !== 'dark';
    }

    get darkSelected() {
        return this.theme === 'dark';
    }

    handleSelection(event) {
        const theme = event.currentTarget.dataset.theme;
        if (theme !== this.theme) {
            this.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
        }
    }
}
