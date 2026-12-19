
// Счётчик кликов

const counter = document.getElementById('counter');

if (counter) {
    let count = 0;

    const increaseButton = document.getElementById('increase');
    const resetButton = document.getElementById('reset');

    increaseButton.addEventListener('click', function () {
        count++;
        counter.textContent = count;
    });

    resetButton.addEventListener('click', function () {
        count = 0;
        counter.textContent = count;
    });
}


// Переключатель темы

const themeButton = document.getElementById('themeButton');

if (themeButton) {
    const preview = document.getElementById('themePreview');

    themeButton.addEventListener('click', function () {
        preview.classList.toggle('dark');

        if (preview.classList.contains('dark')) {
            themeButton.textContent = 'Включить светлую тему';
        } else {
            themeButton.textContent = 'Включить тёмную тему';
        }
    });
}



// Калькулятор
const calculator = document.querySelector('.calculator');

if (calculator) {
    const currentDisplay = document.getElementById('calculatorCurrent');
    const expressionDisplay = document.getElementById('calculatorExpression');
    const buttons = calculator.querySelector('.calculator-buttons');

    let currentInput = '0';
    let previousValue = null;
    let currentOperator = null;
    let waitingForOperand = false;

    function updateDisplay() {
        currentDisplay.textContent = currentInput;
    }

    function formatNumber(number) {
        if (!Number.isFinite(number)) {
            return 'Ошибка';
        }

        return Number(number.toPrecision(12)).toString();
    }

    function enterNumber(number) {
        if (currentInput === 'Ошибка') {
            clearCalculator();
        }

        if (waitingForOperand) {
            currentInput = number;
            waitingForOperand = false;
        } else if (currentInput === '0') {
            currentInput = number;
        } else if (currentInput.length < 15) {
            currentInput += number;
        }

        updateDisplay();
    }

    function enterDecimal() {
        if (currentInput === 'Ошибка') {
            clearCalculator();
        }

        if (waitingForOperand) {
            currentInput = '0.';
            waitingForOperand = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }

        updateDisplay();
    }

    function calculate(first, second, operator) {
        switch (operator) {
            case '+':
                return first + second;
            case '-':
                return first - second;
            case '*':
                return first * second;
            case '/':
                return second === 0 ? NaN : first / second;
            default:
                return second;
        }
    }

    function chooseOperator(operator) {
        if (currentInput === 'Ошибка') {
            return;
        }

        const inputValue = Number(currentInput);

        if (currentOperator && !waitingForOperand) {
            const result = calculate(
                previousValue,
                inputValue,
                currentOperator
            );

            currentInput = formatNumber(result);
            previousValue = Number(currentInput);

            if (currentInput === 'Ошибка') {
                previousValue = null;
                currentOperator = null;
                expressionDisplay.textContent = '';
                updateDisplay();
                return;
            }

            updateDisplay();
        } else {
            previousValue = inputValue;
        }

        currentOperator = operator;
        waitingForOperand = true;

        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };

        expressionDisplay.textContent =
            `${formatNumber(previousValue)} ${symbols[operator]}`;
    }

    function showResult() {
        if (currentOperator === null || previousValue === null) {
            return;
        }

        const secondValue = Number(currentInput);
        const firstValue = previousValue;
        const operator = currentOperator;

        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };

        const result = calculate(firstValue, secondValue, operator);

        expressionDisplay.textContent =
            `${formatNumber(firstValue)} ${symbols[operator]} ${formatNumber(secondValue)} =`;

        currentInput = formatNumber(result);
        previousValue = null;
        currentOperator = null;
        waitingForOperand = true;

        updateDisplay();
    }

    function clearCalculator() {
        currentInput = '0';
        previousValue = null;
        currentOperator = null;
        waitingForOperand = false;

        expressionDisplay.textContent = '';
        updateDisplay();
    }

    function changeSign() {
        if (currentInput === '0' || currentInput === 'Ошибка') {
            return;
        }

        currentInput = currentInput.startsWith('-')
            ? currentInput.slice(1)
            : '-' + currentInput;

        updateDisplay();
    }

    function calculatePercent() {
        if (currentInput === 'Ошибка') {
            return;
        }

        currentInput = formatNumber(Number(currentInput) / 100);
        updateDisplay();
    }

    function deleteLastCharacter() {
        if (waitingForOperand || currentInput === 'Ошибка') {
            return;
        }

        if (currentInput.length > 1) {
            currentInput = currentInput.slice(0, -1);

            if (currentInput === '-') {
                currentInput = '0';
            }
        } else {
            currentInput = '0';
        }

        updateDisplay();
    }

    buttons.addEventListener('click', function (event) {
        const button = event.target.closest('button');

        if (!button) {
            return;
        }

        if (button.dataset.number !== undefined) {
            enterNumber(button.dataset.number);
            return;
        }

        if (button.dataset.operator) {
            chooseOperator(button.dataset.operator);
            return;
        }

        switch (button.dataset.action) {
            case 'clear':
                clearCalculator();
                break;

            case 'sign':
                changeSign();
                break;

            case 'percent':
                calculatePercent();
                break;

            case 'decimal':
                enterDecimal();
                break;

            case 'backspace':
                deleteLastCharacter();
                break;

            case 'equals':
                showResult();
                break;
        }
    });

    // Управление с клавиатуры
    document.addEventListener('keydown', function (event) {
        if (!document.querySelector('.calculator')) {
            return;
        }

        if (/^[0-9]$/.test(event.key)) {
            enterNumber(event.key);
        } else if (event.key === '.') {
            enterDecimal();
        } else if (['+', '-', '*', '/'].includes(event.key)) {
            chooseOperator(event.key);
        } else if (event.key === 'Enter' || event.key === '=') {
            event.preventDefault();
            showResult();
        } else if (event.key === 'Backspace') {
            deleteLastCharacter();
        } else if (event.key === 'Escape') {
            clearCalculator();
        }
    });
}




// Модальное окно

const openModalButton = document.getElementById('openModal');

if (openModalButton) {
    const modal = document.getElementById('modal');
    const modalWindow = modal.querySelector('.modal-window');
    const dragHandle = modal.querySelector('.modal-drag-handle');
    const closeModalButton = document.getElementById('closeModal');

    let isDragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    // Открытие окна

    openModalButton.addEventListener('click', function () {
        modalWindow.style.left = '50%';
        modalWindow.style.top = '50%';
        modalWindow.style.transform = 'translate(-50%, -50%)';

        modal.classList.add('active');
    });

    // Закрытие окна

    function closeModal() {
        modal.classList.remove('active');
    }

    closeModalButton.addEventListener('click', closeModal);

    // Закрытие при клике вне окна

    modalWindow.addEventListener('click', function (event) {
        event.stopPropagation();
    });

    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });

    // Начало перетаскивания

    dragHandle.addEventListener('pointerdown', function (event) {
        if (event.button !== 0) {
            return;
        }

        const rect = modalWindow.getBoundingClientRect();

        isDragging = true;

        dragOffsetX = event.clientX - rect.left;
        dragOffsetY = event.clientY - rect.top;

        modalWindow.style.left = rect.left + 'px';
        modalWindow.style.top = rect.top + 'px';
        modalWindow.style.transform = 'none';

        dragHandle.setPointerCapture(event.pointerId);
    });

    // Перемещение окна

    dragHandle.addEventListener('pointermove', function (event) {
        if (!isDragging) {
            return;
        }

        const width = modalWindow.offsetWidth;
        const height = modalWindow.offsetHeight;

        let left = event.clientX - dragOffsetX;
        let top = event.clientY - dragOffsetY;

        left = Math.max(0, Math.min(left, window.innerWidth - width));
        top = Math.max(0, Math.min(top, window.innerHeight - height));

        modalWindow.style.left = left + 'px';
        modalWindow.style.top = top + 'px';
    });

    // Завершение перетаскивания

    dragHandle.addEventListener('pointerup', function () {
        isDragging = false;
    });

    dragHandle.addEventListener('pointercancel', function () {
        isDragging = false;
    });
}


// Прогресс-бар

const progressSlider = document.getElementById('progressSlider');

if (progressSlider) {
    const progressFill = document.getElementById('progressFill');
    const progressValue = document.getElementById('progressValue');

    progressSlider.addEventListener('input', function () {
        const value = progressSlider.value;

        progressFill.style.width = value + '%';
        progressValue.textContent = value + '%';
    });
}


// Показать / Скрыть пароль

const passwordInput = document.getElementById('passwordInput');

if (passwordInput) {
    const togglePassword = document.getElementById('togglePassword');

    togglePassword.addEventListener('click', function () {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            togglePassword.textContent = 'Скрыть';
        } else {
            passwordInput.type = 'password';
            togglePassword.textContent = 'Показать';
        }
    });
}
