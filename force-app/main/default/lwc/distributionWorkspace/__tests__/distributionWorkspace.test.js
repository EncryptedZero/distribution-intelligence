import { createElement } from 'lwc';
import DistributionWorkspace from 'c/distributionWorkspace';

const storageKey = 'distribution-intelligence.theme';

function mountWorkspace() {
    const workspace = createElement('c-distribution-workspace', { is: DistributionWorkspace });
    document.body.appendChild(workspace);
    return {
        boundary: workspace.shadowRoot.querySelector('section'),
        toggle: workspace.shadowRoot.querySelector('c-theme-toggle')
    };
}

afterEach(() => {
    document.body.replaceChildren();
    jest.restoreAllMocks();
    localStorage.clear();
});

it.each([null, 'sepia'])('defaults to light for stored preference %s', (value) => {
    if (value !== null) {
        localStorage.setItem(storageKey, value);
    }
    const { boundary, toggle } = mountWorkspace();
    expect(boundary.dataset.theme).toBe('light');
    expect(toggle.theme).toBe('light');
});

it('switches both ways, persists the choice, and restores it on a new mount', async () => {
    const { boundary, toggle } = mountWorkspace();

    toggle.shadowRoot.querySelector('[data-theme="dark"]').click();
    await Promise.resolve();
    expect(boundary.dataset.theme).toBe('dark');
    expect(toggle.theme).toBe('dark');
    expect(localStorage.getItem(storageKey)).toBe('dark');

    document.body.replaceChildren();
    const restored = mountWorkspace();
    expect(restored.boundary.dataset.theme).toBe('dark');
    restored.toggle.shadowRoot.querySelector('[data-theme="light"]').click();
    await Promise.resolve();
    expect(restored.boundary.dataset.theme).toBe('light');
    expect(localStorage.getItem(storageKey)).toBe('light');
});

it('switches in memory when storage reads and writes fail', async () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('Storage unavailable');
    });
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Storage unavailable');
    });

    const { boundary, toggle } = mountWorkspace();
    expect(boundary.dataset.theme).toBe('light');

    toggle.shadowRoot.querySelector('[data-theme="dark"]').click();
    await Promise.resolve();
    expect(boundary.dataset.theme).toBe('dark');
});
