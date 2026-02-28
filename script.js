// Simple calculator script
const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

buttons.addEventListener('click', (e) => {
    const btn = e.target;
    if (btn.tagName !== 'BUTTON') return;
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === 'clear') { display.value = ''; return; }
    if (action === 'back') { display.value = display.value.slice(0, -1); return; }
    if (action === 'eval') { evaluate(); return; }
    // append clicked value
    display.value += (value ?? '');
});

// keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); evaluate(); return; }
    if (e.key === 'Escape') { display.value = ''; return; }
    if (e.key === 'Backspace') { display.value = display.value.slice(0, -1); return; }
    // allow digits, operators and parentheses
    if (/^[0-9+\-*/().%]$/.test(e.key)) {
        display.value += e.key;
    }
});

function evaluate() {
    const expr = display.value.trim();
    if (!expr) return;
    // basic safety: allow only digits, whitespace, operators and parentheses
    if (!/^[0-9+\-*/().%\s]+$/.test(expr)) { display.value = 'Error'; return; }
    try {
        // eslint-disable-next-line no-new-func
        const result = Function('"use strict"; return (' + expr + ')')();
        display.value = String(result);
    } catch (err) {
        display.value = 'Error';
    }
}
