/**
 * Motor de Simulación Impositiva - DGR Corrientes 2026
 * Core Logic Engine
 */

class TaxEngine {
    constructor() {
        // Alícuota General (Regla General de la Ley Tarifaria)
        this.BASE_RATE = 2.9;

        // Mínimo Mensual de Ley
        this.MONTHLY_MINIMUM = 10500;

        // Umbral de Facturación Mensual para Agente de Retención/Percepción
        this.AGENT_THRESHOLD = 85000000;

        // Tabla de Monotributo Unificado (Montos fijos según categoría)
        this.MONOTRIBUTO_TABLE = {
            'A': 25694.97,
            'B': 29524.03,
            'C': 33853.52,
            'D': 39533.45,
            'E': 47025.85,
            'F': 56091.91,
            'G': 64348.91,
            'H': 95823.95
        };
    }

    /**
     * Paso 1: Mapeo de Alícuota
     * @param {Object} naesItem La actividad detectada
     * @param {string|null} tradeType 'MAYORISTA' o 'MINORISTA' (si aplica)
     * @returns {number} La alícuota a aplicar
     */
    determineRate(naesItem, tradeType = null) {
        if (!naesItem) return this.BASE_RATE;

        let rate = naesItem.rate;

        // Reglas específicas según tipo de venta (Mayorista/Minorista)
        // Solo aplican si el NAES no es una excepción crítica con tasa propia
        const isException = ['471130', '471192', '641930', '861010'].includes(naesItem.code);

        if (!isException) {
            if (tradeType === 'MAYORISTA' && rate === 2.9) {
                // Si detectó un rubro minorista pero el usuario aclara que es mayorista
                rate = 2.5;
            } else if (tradeType === 'MINORISTA' && rate === 2.5) {
                // Si detectó un rubro mayorista pero el usuario aclara que es minorista
                rate = 2.9;
            }
        }

        return rate;
    }

    /**
     * Motor principal de cálculo impositivo
     * @param {Object} params
     * @param {Object} params.naesItem Actividad NAES seleccionada { code, name, category, rate }
     * @param {number} params.monthlyRevenue Facturación mensual proyectada
     * @param {string} params.tradeType 'MAYORISTA' | 'MINORISTA' | null
     * @param {string} params.monotributoCategory Categoría Monotributo ('A'-'H') o null
     * @returns {Object} Resultado estructurado de la simulación
     */
    calculate(params) {
        const { naesItem, monthlyRevenue, tradeType, monotributoCategory } = params;

        // Objeto de respuesta
        const result = {
            activity: naesItem ? `${naesItem.name} [NAES ${naesItem.code}]` : 'Actividad General No Especificada',
            regime: 'General',
            rate: null,
            determinedTax: 0,
            observations: []
        };

        // Paso 3: Régimen Simplificado (Monotributo Unificado)
        if (monotributoCategory && this.MONOTRIBUTO_TABLE[monotributoCategory]) {
            result.regime = 'Simplificado (Monotributo Unificado)';
            result.rate = 'No aplicable';
            result.determinedTax = this.MONOTRIBUTO_TABLE[monotributoCategory];
            result.observations.push({
                type: 'info',
                text: `Al estar adherido al Monotributo Unificado (Categoría ${monotributoCategory}), abona un monto fijo mensual consolidado. No corresponde aplicar alícuota sobre facturación.`
            });
            return result; // Termina el cálculo acá
        }

        // Paso 1: Mapeo (Alícuota)
        let rate = this.determineRate(naesItem, tradeType);

        // Excepción de tope en Salud
        if (naesItem && naesItem.category === 'Salud' && rate === 3.0) {
            const annualRevenue = monthlyRevenue * 12;
            if (annualRevenue > 333900000) {
                rate = 5.0;
                result.observations.push({
                    type: 'warning',
                    text: 'Alícuota incrementada al 5.0% por facturación anual proyectada superior a $333.900.000 (Tope Sector Salud).'
                });
            }
        }

        result.rate = rate;

        // Exentos (Producción Primaria)
        if (rate === 0) {
            result.regime = 'Exento';
            result.determinedTax = 0;
            result.observations.push({
                type: 'success',
                text: 'Actividad de Producción Primaria exenta del pago de Ingresos Brutos en jurisdicción local.'
            });
            return result;
        }

        // Paso 2: Validación de Mínimos
        let calculatedTax = monthlyRevenue * (rate / 100);

        if (calculatedTax < this.MONTHLY_MINIMUM) {
            result.determinedTax = this.MONTHLY_MINIMUM;
            result.observations.push({
                type: 'info',
                text: `Impuesto ajustado al Mínimo Mensual de Ley ($10.500) ya que el cálculo base arrojaba $${this.formatCurrency(calculatedTax)}.`
            });
        } else {
            result.determinedTax = calculatedTax;
        }

        // Paso 4: Detección de Agentes
        if (monthlyRevenue > this.AGENT_THRESHOLD) {
            result.observations.push({
                type: 'danger',
                text: 'ATENCIÓN: Facturación mensual proyectada superior a $85.000.000. Califica para ser designado como Agente de Retención/Percepción de la DGR Corrientes.'
            });
        }

        return result;
    }

    /**
     * Utilidad para formatear moneda ARS
     */
    formatCurrency(amount) {
        return new Intl.NumberFormat('es-AR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }
}
