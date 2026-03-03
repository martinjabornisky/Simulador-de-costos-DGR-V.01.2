/**
 * App Controller - Motor de Simulación Impositiva DGR Corrientes
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    const state = {
        step: 0, // 0: Init, 1: Rubro, 2: Mayorista/Minorista, 3: Monotributo, 4: Facturación, 5: Resultado
        naesItem: null,
        tradeType: null, // 'MAYORISTA' | 'MINORISTA'
        monotributoCategory: null,
        monthlyRevenue: 0
    };

    // --- Services ---
    const searchEngine = new NaesSearchEngine(NAES_DATA);
    const taxEngine = new TaxEngine();

    // --- DOM Elements ---
    const chatMessages = document.getElementById('chat-messages');
    const inputField = document.getElementById('user-input');
    const sendBtn = document.getElementById('btn-send');
    const resetBtn = document.getElementById('btn-reset');
    const suggestionsContainer = document.getElementById('suggestions-container');
    const inputHint = document.getElementById('input-hint');

    // --- UI Helpers ---

    // Formats currency nicely
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS',
            minimumFractionDigits: 2
        }).format(amount);
    };

    // Scrolls to the bottom of the chat
    const scrollToBottom = () => {
        const chatArea = document.getElementById('chat-area');
        chatArea.scrollTop = chatArea.scrollHeight;
    };

    // Shows typing indicator for realism
    const showTypingIndicator = () => {
        const id = 'typing-' + Date.now();
        const html = `
            <div class="message message--bot" id="${id}">
                <div class="message__avatar">DGR</div>
                <div class="message__content typing-indicator">
                    <div class="typing-indicator__dot"></div>
                    <div class="typing-indicator__dot"></div>
                    <div class="typing-indicator__dot"></div>
                </div>
            </div>
        `;
        chatMessages.insertAdjacentHTML('beforeend', html);
        scrollToBottom();
        return id;
    };

    // Removes typing indicator
    const removeTypingIndicator = (id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
    };

    // Adds a bot message
    const addBotMessage = (text, delay = 600) => {
        return new Promise(resolve => {
            const typingId = showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator(typingId);
                const html = `
                    <div class="message message--bot">
                        <div class="message__avatar">DGR</div>
                        <div class="message__content">
                            <p>${text}</p>
                        </div>
                    </div>
                `;
                chatMessages.insertAdjacentHTML('beforeend', html);
                scrollToBottom();
                resolve();
            }, delay);
        });
    };

    // Adds a user message
    const addUserMessage = (text) => {
        const html = `
            <div class="message message--user">
                <div class="message__avatar">Tú</div>
                <div class="message__content">
                    <p>${text}</p>
                </div>
            </div>
        `;
        chatMessages.insertAdjacentHTML('beforeend', html);
        scrollToBottom();
    };

    // Adds option buttons
    const addOptions = (options, callback) => {
        const optionsHtml = options.map(opt => `
            <button class="option-btn" data-value="${opt.value}">${opt.label}</button>
        `).join('');

        const container = document.createElement('div');
        container.className = 'options-grid';
        container.innerHTML = optionsHtml;

        chatMessages.appendChild(container);
        scrollToBottom();

        // Attach listeners
        const btns = container.querySelectorAll('.option-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', function () {
                // Disable all buttons
                btns.forEach(b => {
                    b.disabled = true;
                    if (b !== this) b.style.opacity = '0.5';
                });
                this.classList.add('option-btn--selected');

                // Trigger callback
                callback(this.dataset.value, this.innerText);
            });
        });
    };

    // --- Core Flow Logic ---

    const initFlow = async () => {
        chatMessages.innerHTML = '';
        state.step = 1;
        state.naesItem = null;
        state.tradeType = null;
        state.monotributoCategory = null;
        state.monthlyRevenue = 0;

        inputField.value = '';
        inputField.disabled = false;
        sendBtn.disabled = false;
        inputField.placeholder = "Ej: Kiosco, Panadería, Vendo ropa...";
        inputHint.innerText = "Ingresá el rubro o actividad económica del contribuyente";
        suggestionsContainer.style.display = 'none';

        await addBotMessage("¡Hola! Soy el asistente virtual de la **DGR Corrientes**.");
        await addBotMessage("Te voy a ayudar a calcular el Impuesto sobre los Ingresos Brutos según la Ley Tarifaria 2026.");
        await addBotMessage("Para empezar, **¿a qué rubro te dedicás o qué actividad económica realizás?**");
        inputField.focus();
    };

    const processUserInput = async () => {
        const text = inputField.value.trim();
        if (!text) return;

        // Hide suggestions if open
        suggestionsContainer.style.display = 'none';

        if (state.step === 1) { // Rubro
            addUserMessage(text);
            inputField.value = '';

            // Search NAES
            const results = searchEngine.search(text);

            if (results.length === 0) {
                await addBotMessage("No encontré un rubro exacto para eso en el nomenclador. Aplicaremos la **Alícuota General por defecto (2.9%)**.");
                state.naesItem = {
                    code: 'DEFAULT',
                    name: text,
                    category: 'Comercio General / No Especificado',
                    rate: 2.9
                };
                askTradeType();
            } else if (results.length === 1 || results[0].score > 150) {
                // High confidence match
                state.naesItem = results[0];
                await addBotMessage(`Detecté el rubro: **${state.naesItem.name}** (NAES ${state.naesItem.code}).`);
                checkIfTradeTypeNeeded();
            } else {
                // Multiple options
                await addBotMessage("Encontré varias opciones. Por favor, selecciona la más precisa:");
                renderNaesOptions(results);
            }
        }
        else if (state.step === 4) { // Facturación
            addUserMessage(text);

            // Parse currency
            const amountStr = text.replace(/[^0-9,]/g, '').replace(',', '.');
            const amount = parseFloat(amountStr);

            if (isNaN(amount) || amount <= 0) {
                inputField.value = '';
                await addBotMessage("Por favor, ingresá un monto válido (ej: 500000).");
                return;
            }

            state.monthlyRevenue = amount;
            inputField.value = '';
            inputField.disabled = true;
            sendBtn.disabled = true;

            finishSimulation();
        }
    };

    // Step 1b: Render UI options for NAES disambiguation
    const renderNaesOptions = (results) => {
        inputField.disabled = true;
        sendBtn.disabled = true;

        const resultsHtml = results.map(item => `
            <div class="search-result-item" data-code="${item.code}">
                <span class="search-result-item__code">${item.code}</span>
                <span class="search-result-item__name">${item.name}</span>
            </div>
        `).join('');

        const container = document.createElement('div');
        container.className = 'search-results';
        container.innerHTML = resultsHtml;
        chatMessages.appendChild(container);
        scrollToBottom();

        // Add "Ninguna" option
        addOptions([{ label: 'Ninguna de estas (Aplicar General 2.9%)', value: 'NONE' }], async (val) => {
            if (val === 'NONE') {
                state.naesItem = { code: 'DEFAULT', name: 'Actividad General', category: 'General', rate: 2.9 };
                askTradeType();
            }
            container.style.opacity = '0.5';
            container.style.pointerEvents = 'none';
        });

        // Add listeners to results
        container.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', async function () {
                const code = this.dataset.code;
                state.naesItem = results.find(r => r.code === code);

                // Visual feedback
                container.querySelectorAll('.search-result-item').forEach(el => {
                    el.style.opacity = '0.5';
                    el.style.pointerEvents = 'none';
                });
                this.style.opacity = '1';
                this.classList.add('suggestion-item--active'); // recycle class for styles

                addUserMessage(`Seleccioné: ${state.naesItem.name}`);
                checkIfTradeTypeNeeded();
            });
        });
    };

    // Logic gate between Step 1 and 2/3
    const checkIfTradeTypeNeeded = () => {
        // Only ask Mayorista/Minorista if it is a commercial activity (not Industry, Primary, Construction, etc.)
        const isCommercial = ['Venta al por Mayor', 'Venta al por Menor'].includes(state.naesItem.category);
        const isException = ['471130', '471192'].includes(state.naesItem.code); // Minis and Kioscos don't need disambiguation

        if (isCommercial && !isException) {
            askTradeType();
        } else {
            askMonotributo();
        }
    };

    // Step 2: Mayorista vs Minorista
    const askTradeType = async () => {
        state.step = 2;
        inputField.disabled = true;
        sendBtn.disabled = true;

        await addBotMessage("Esta actividad comercial, ¿es venta al por mayor o al por menor?");

        addOptions([
            { label: 'Mayorista', value: 'MAYORISTA' },
            { label: 'Minorista', value: 'MINORISTA' }
        ], async (val, label) => {
            addUserMessage(label);
            state.tradeType = val;
            askMonotributo();
        });
    };

    // Step 3: Monotributo
    const askMonotributo = async () => {
        state.step = 3;
        inputField.disabled = true;
        sendBtn.disabled = true;

        await addBotMessage("¿Estás adherido al Régimen Simplificado (Monotributo Unificado)?");

        addOptions([
            { label: 'Sí, soy Monotributista', value: 'YES' },
            { label: 'No, soy Responsable Inscripto / General', value: 'NO' }
        ], async (val, label) => {
            addUserMessage(label);

            if (val === 'YES') {
                askMonotributoCategory();
            } else {
                askRevenue();
            }
        });
    };

    // Step 3b: Categoría
    const askMonotributoCategory = async () => {
        await addBotMessage("¿Qué categoría de Monotributo tenés?");

        const categories = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
        const gridHtml = categories.map(cat => `
            <button class="mono-btn" data-cat="${cat}">
                <span class="mono-btn__letter">Cat. ${cat}</span>
                <span class="mono-btn__amount">${formatCurrency(taxEngine.MONOTRIBUTO_TABLE[cat])}</span>
            </button>
        `).join('');

        const container = document.createElement('div');
        container.className = 'mono-grid';
        container.innerHTML = gridHtml;
        chatMessages.appendChild(container);
        scrollToBottom();

        const btns = container.querySelectorAll('.mono-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', async function () {
                btns.forEach(b => {
                    b.disabled = true;
                    if (b !== this) b.style.opacity = '0.5';
                });
                this.style.borderColor = 'var(--accent-primary)';
                this.style.background = 'rgba(59, 130, 246, 0.2)';

                state.monotributoCategory = this.dataset.cat;
                addUserMessage(`Categoría ${state.monotributoCategory}`);

                // Skip revenue if Monotributo calculation is fixed
                finishSimulation();
            });
        });
    };

    // Step 4: Facturación
    const askRevenue = async () => {
        state.step = 4;
        inputField.disabled = false;
        sendBtn.disabled = false;
        inputField.placeholder = "Ej: 1500000";
        inputHint.innerText = "Ingresá solo números. Referencia mensual.";
        inputField.type = "text"; // Keep text to allow commas/dots parsing, but suggest numbers
        inputField.inputMode = "decimal";
        inputField.focus();

        await addBotMessage("Por último, ingresá la **facturación mensual proyectada** neta de IVA:");
    };

    // Step 5: Result
    const finishSimulation = async () => {
        state.step = 5;
        await addBotMessage("Procesando los datos según Ley Tarifaria 2026...");

        const result = taxEngine.calculate(state);

        // Render Result Card
        setTimeout(() => {
            const obsHtml = result.observations.map(obs => {
                let icon = 'ℹ️';
                if (obs.type === 'danger') icon = '🚨';
                if (obs.type === 'warning') icon = '⚠️';
                if (obs.type === 'success') icon = '✅';
                return `<div class="observation observation--${obs.type}"><span class="observation__icon">${icon}</span><span>${obs.text}</span></div>`;
            }).join('');

            const rateStr = result.rate === 'No aplicable' ? result.rate : `${result.rate}%`;

            const cardHtml = `
                <div class="result-card">
                    <div class="result-card__header">
                        <div class="result-card__icon">📊</div>
                        <div>
                            <div class="result-card__title">Resultado de Simulación</div>
                            <div class="result-card__subtitle">Parámetros DGR Corrientes 2026</div>
                        </div>
                    </div>
                    <div class="result-card__rows">
                        <div class="result-card__row">
                            <span class="result-card__label">Actividad</span>
                            <span class="result-card__value" style="max-width: 60%;">${result.activity}</span>
                        </div>
                        <div class="result-card__row">
                            <span class="result-card__label">Régimen</span>
                            <span class="result-card__value">${result.regime}</span>
                        </div>
                        <div class="result-card__row">
                            <span class="result-card__label">Alícuota Base</span>
                            <span class="result-card__value result-card__value--rate">${rateStr}</span>
                        </div>
                        <div class="result-card__row" style="margin-top: 10px; border-top: 1px dashed rgba(255,255,255,0.2); padding-top: 15px;">
                            <span class="result-card__label">Impuesto Determinado Mensual</span>
                            <span class="result-card__value result-card__value--highlight">${formatCurrency(result.determinedTax)}</span>
                        </div>
                    </div>
                    ${obsHtml ? `<div style="margin-top: 20px;">${obsHtml}</div>` : ''}
                </div>
            `;

            chatMessages.insertAdjacentHTML('beforeend', cardHtml);
            scrollToBottom();

            setTimeout(() => {
                addBotMessage("Si querés realizar otra simulación, hacé clic en 'Nueva consulta' arriba.");
            }, 1000);

        }, 1200);
    };

    // --- Typeahead Auto-suggestions Logic ---
    let debounceTimer;
    inputField.addEventListener('input', (e) => {
        if (state.step !== 1) return;

        clearTimeout(debounceTimer);
        const query = e.target.value;

        if (query.trim().length < 2) {
            suggestionsContainer.style.display = 'none';
            return;
        }

        debounceTimer = setTimeout(() => {
            const results = searchEngine.search(query, 5); // Max 5 suggestions
            if (results.length > 0) {
                const html = results.map(item => `
                    <div class="suggestion-item" data-name="${item.name}">
                        <span class="suggestion-item__code">${item.code}</span>
                        <span class="suggestion-item__name">${item.name}</span>
                        <span class="suggestion-item__rate">${item.rate}%</span>
                    </div>
                `).join('');

                suggestionsContainer.innerHTML = html;
                suggestionsContainer.style.display = 'block';

                // Attach click handlers
                suggestionsContainer.querySelectorAll('.suggestion-item').forEach(el => {
                    el.addEventListener('click', function () {
                        inputField.value = this.dataset.name;
                        suggestionsContainer.style.display = 'none';
                        inputField.focus();
                    });
                });
            } else {
                suggestionsContainer.style.display = 'none';
            }
        }, 300);
    });

    // Handle Enter key
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            processUserInput();
        }
    });

    // Link events
    sendBtn.addEventListener('click', processUserInput);
    resetBtn.addEventListener('click', initFlow);

    // Click outside hides suggestions
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.input-area')) {
            suggestionsContainer.style.display = 'none';
        }
    });

    // Start App
    initFlow();
});
