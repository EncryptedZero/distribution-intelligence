import { createElement } from 'lwc';
import ThemeToggle from 'c/themeToggle';

afterEach(() => {
    document.body.replaceChildren();
});

it('labels native buttons and reports the controlled selection', () => {
    const toggle = createElement('c-theme-toggle', { is: ThemeToggle });
    toggle.theme = 'dark';
    document.body.appendChild(toggle);

    const [light, dark] = toggle.shadowRoot.querySelectorAll('button');
    expect(light.textContent).toContain('Light');
    expect(dark.textContent).toContain('Dark');
    expect(light.getAttribute('aria-pressed')).toBe('false');
    expect(dark.getAttribute('aria-pressed')).toBe('true');

    const onThemeChange = jest.fn();
    toggle.addEventListener('themechange', onThemeChange);
    dark.click();
    expect(onThemeChange).not.toHaveBeenCalled();
    light.click();
    expect(onThemeChange).toHaveBeenCalledTimes(1);
    expect(onThemeChange.mock.calls[0][0].detail).toEqual({ theme: 'light' });
    expect(dark.getAttribute('aria-pressed')).toBe('true');
});
