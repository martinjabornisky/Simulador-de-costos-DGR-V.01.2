/**
 * Nomenclador de Actividades Económicas del Sistema (NAES)
 * Provincia de Corrientes - RG 293/2025
 */

const NAES_DATA = [
    // --- PRODUCCIÓN PRIMARIA (010000-090000) - Exento (0%) ---
    { code: "011111", name: "Cultivo de arroz", category: "Producción Primaria", rate: 0.0, tags: ["campo", "cosecha", "agricultura", "cereal"] },
    { code: "011121", name: "Cultivo de maíz", category: "Producción Primaria", rate: 0.0, tags: ["campo", "cosecha", "agricultura", "cereal"] },
    { code: "011211", name: "Cultivo de soja", category: "Producción Primaria", rate: 0.0, tags: ["campo", "cosecha", "agricultura", "oleaginosa"] },
    { code: "012110", name: "Cultivo de vid", category: "Producción Primaria", rate: 0.0, tags: ["uva", "viñedo", "fruta"] },
    { code: "012311", name: "Cultivo de manzana y pera", category: "Producción Primaria", rate: 0.0, tags: ["fruta", "quinta", "manzanas", "peras"] },
    { code: "012320", name: "Cultivo de cítricos", category: "Producción Primaria", rate: 0.0, tags: ["naranja", "limón", "mandarina", "pomelo", "fruta"] },
    { code: "014113", name: "Cría de ganado bovino", category: "Producción Primaria", rate: 0.0, tags: ["vaca", "toro", "hacienda", "campo", "ganadería"] },
    { code: "014211", name: "Cría de ganado equino", category: "Producción Primaria", rate: 0.0, tags: ["caballo", "yegua", "potro", "ganadería"] },
    { code: "014300", name: "Cría de camélidos", category: "Producción Primaria", rate: 0.0, tags: ["alpaca", "llama", "vicuña", "ganadería"] },
    { code: "014410", name: "Cría de ganado ovino - lanas", category: "Producción Primaria", rate: 0.0, tags: ["oveja", "cordero", "lana", "ganadería"] },
    { code: "014510", name: "Cría de ganado porcino", category: "Producción Primaria", rate: 0.0, tags: ["chancho", "cerdo", "ganadería"] },
    { code: "014610", name: "Producción de leche", category: "Producción Primaria", rate: 0.0, tags: ["tambo", "vaca lechera", "lácteo"] },
    { code: "021110", name: "Plantación de bosques", category: "Producción Primaria", rate: 0.0, tags: ["forestación", "árboles", "madera", "pino", "eucalipto"] },
    { code: "031110", name: "Pesca de mar", category: "Producción Primaria", rate: 0.0, tags: ["mar", "pescado", "barco"] },
    { code: "031200", name: "Pesca continental", category: "Producción Primaria", rate: 0.0, tags: ["río", "pescado", "laguna"] },

    // --- INDUSTRIA MANUFACTURERA (100000-330000) - 1.15% (Local) ---
    { code: "101011", name: "Matanza de ganado bovino", category: "Industria", rate: 1.15, tags: ["frigorífico", "matadero", "carne", "vaca", "faena"] },
    { code: "101012", name: "Procesamiento de carne bovina", category: "Industria", rate: 1.15, tags: ["frigorífico", "carne", "corte", "envasado"] },
    { code: "101040", name: "Matanza de aves", category: "Industria", rate: 1.15, tags: ["frigorífico", "pollo", "gallina", "faena"] },
    { code: "103011", name: "Preparación de conservas de frutas", category: "Industria", rate: 1.15, tags: ["mermelada", "dulce", "fruta", "envasado"] },
    { code: "104011", name: "Elaboración de aceites y grasas", category: "Industria", rate: 1.15, tags: ["aceite", "grasa", "comestible", "soja", "girasol"] },
    { code: "105010", name: "Elaboración de leches y productos lácteos", category: "Industria", rate: 1.15, tags: ["usina", "queso", "yogur", "crema", "manteca"] },
    { code: "107110", name: "Elaboración de pan y productos de panadería", category: "Industria", rate: 1.15, tags: ["pan", "factura", "galleta", "masa", "panificación"] },
    { code: "110100", name: "Destilación de bebidas alcohólicas", category: "Industria", rate: 1.15, tags: ["alcohol", "licor", "destilería", "bebida"] },
    { code: "110300", name: "Elaboración de cerveza y malta", category: "Industria", rate: 1.15, tags: ["cerveza", "artesanal", "malta", "bebida"] },
    { code: "131110", name: "Preparación de fibras textiles", category: "Industria", rate: 1.15, tags: ["algodón", "lana", "hilo", "tela"] },
    { code: "141130", name: "Confección de prendas de vestir", category: "Industria", rate: 1.15, tags: ["ropa", "taller", "costura", "indumentaria", "textil"] },
    { code: "151200", name: "Fabricación de calzado", category: "Industria", rate: 1.15, tags: ["zapatos", "zapatillas", "botas", "cuero"] },
    { code: "161001", name: "Aserrado y cepillado de madera", category: "Industria", rate: 1.15, tags: ["aserradero", "tabla", "tirante", "madera"] },
    { code: "310010", name: "Fabricación de muebles y partes de muebles", category: "Industria", rate: 1.15, tags: ["carpintería", "mesa", "silla", "placard", "madera", "mueble"] },

    // --- VENTA AL POR MAYOR (460000-469000) - 2.5% ---
    { code: "461011", name: "Venta al por mayor en comisión de productos agrícolas", category: "Venta al por Mayor", rate: 2.5, tags: ["acopio", "comisionista", "cereal", "corredor", "mayorista"] },
    { code: "462200", name: "Venta al por mayor de materias primas agropecuarias", category: "Venta al por Mayor", rate: 2.5, tags: ["semilla", "fertilizante", "agroquímico", "campo", "mayorista"] },
    { code: "463111", name: "Venta al por mayor de fiambres y quesos", category: "Venta al por Mayor", rate: 2.5, tags: ["fiambrería", "distribuidora", "queso", "embutido", "mayorista"] },
    { code: "463121", name: "Venta al por mayor de carnes rojas y derivados", category: "Venta al por Mayor", rate: 2.5, tags: ["carnicería", "distribuidora", "abasto", "vaca", "mayorista"] },
    { code: "463170", name: "Venta al por mayor de alimentos balanceados", category: "Venta al por Mayor", rate: 2.5, tags: ["alimento", "perro", "gato", "mascota", "forraje", "mayorista"] },
    { code: "463211", name: "Venta al por mayor de bebidas alcohólicas", category: "Venta al por Mayor", rate: 2.5, tags: ["distribuidora", "vino", "cerveza", "licor", "bebida", "mayorista"] },
    { code: "464111", name: "Venta al por mayor de hilados y telas", category: "Venta al por Mayor", rate: 2.5, tags: ["tela", "hilo", "textil", "mercería", "mayorista"] },
    { code: "464211", name: "Venta al por mayor de prendas de vestir", category: "Venta al por Mayor", rate: 2.5, tags: ["ropa", "tienda", "indumentaria", "mayorista", "distribuidora"] },
    { code: "464310", name: "Venta al por mayor de artículos de farmacia y perfumería", category: "Venta al por Mayor", rate: 2.5, tags: ["droguería", "remedio", "medicamento", "perfume", "cosmético", "mayorista"] },
    { code: "465990", name: "Venta al por mayor de máquinas y equipos", category: "Venta al por Mayor", rate: 2.5, tags: ["maquinaria", "herramienta", "industrial", "mayorista"] },
    { code: "466310", name: "Venta al por mayor de aberturas y maderas", category: "Venta al por Mayor", rate: 2.5, tags: ["corralón", "puerta", "ventana", "madera", "construcción", "mayorista"] },
    { code: "466320", name: "Venta al por mayor de materiales de construcción", category: "Venta al por Mayor", rate: 2.5, tags: ["corralón", "cemento", "arena", "ladrillo", "hierro", "mayorista"] },
    { code: "469090", name: "Venta al por mayor de mercancías n.c.p.", category: "Venta al por Mayor", rate: 2.5, tags: ["distribuidora", "varios", "bazar", "limpieza", "mayorista"] },

    // --- VENTA AL POR MENOR (470000-479000) - 2.9% (Regla General) y Excepciones ---
    { code: "471110", name: "Venta al por menor en hipermercados", category: "Venta al por Menor", rate: 2.9, tags: ["hipermercado", "supermercado", "gran superficie", "alimento"] },
    { code: "471120", name: "Venta al por menor en supermercados", category: "Venta al por Menor", rate: 2.9, tags: ["supermercado", "comida", "alimento", "almacén grande"] },
    { code: "471130", name: "Venta al por menor en minimercados", category: "Venta al por Menor", rate: 1.5, tags: ["minimercado", "almacén", "despensa", "autoservicio", "comida", "alimento"] }, // EXCEPCIÓN CRÍTICA
    { code: "471191", name: "Venta al por menor en fiambrerías y dietéticas", category: "Venta al por Menor", rate: 2.9, tags: ["fiambrería", "quesería", "dietética", "saludable", "comida"] },
    { code: "471192", name: "Venta al por menor en kioscos y polirrubros", category: "Venta al por Menor", rate: 6.0, tags: ["kiosco", "quiosco", "polirrubro", "golosina", "tabaco", "cigarrillo"] }, // EXCEPCIÓN CRÍTICA
    { code: "472111", name: "Venta al por menor de productos lácteos", category: "Venta al por Menor", rate: 2.9, tags: ["lechería", "queso", "lácteo"] },
    { code: "472120", name: "Venta al por menor de fiambres y embutidos", category: "Venta al por Menor", rate: 2.9, tags: ["fiambrería", "queso", "salame"] },
    { code: "472130", name: "Venta al por menor de carnes rojas", category: "Venta al por Menor", rate: 2.9, tags: ["carnicería", "vaca", "asado", "carne"] },
    { code: "472140", name: "Venta al por menor de aves, huevos y caza", category: "Venta al por Menor", rate: 2.9, tags: ["pollería", "pollo", "huevo"] },
    { code: "472150", name: "Venta al por menor de pescados y productos de la pesca", category: "Venta al por Menor", rate: 2.9, tags: ["pescadería", "pescado", "marisco"] },
    { code: "472160", name: "Venta al por menor de frutas, legumbres y hortalizas", category: "Venta al por Menor", rate: 2.9, tags: ["verdulería", "frutería", "verdura", "fruta"] },
    { code: "472171", name: "Venta al por menor de pan y productos de panadería", category: "Venta al por Menor", rate: 2.9, tags: ["panadería", "factura", "pan", "chipá"] },
    { code: "472200", name: "Venta al por menor de bebidas", category: "Venta al por Menor", rate: 2.9, tags: ["vinoteca", "bebida", "cerveza", "vino", "alcohol"] },
    { code: "473000", name: "Venta al por menor de combustible", category: "Venta al por Menor", rate: 2.9, tags: ["estación de servicio", "nafta", "gasoil", "gnc"] },
    { code: "474010", name: "Venta al por menor de equipos y periféricos informáticos", category: "Venta al por Menor", rate: 2.9, tags: ["computación", "pc", "notebook", "impresora", "informática"] },
    { code: "474020", name: "Venta al por menor de aparatos de telefonía", category: "Venta al por Menor", rate: 2.9, tags: ["celular", "teléfono", "funda", "accesorio"] },
    { code: "475210", name: "Venta al por menor de aberturas", category: "Venta al por Menor", rate: 2.9, tags: ["puerta", "ventana", "madera", "aluminio"] },
    { code: "475220", name: "Venta al por menor de maderas y artículos de madera", category: "Venta al por Menor", rate: 2.9, tags: ["maderera", "tabla", "tirante"] },
    { code: "475230", name: "Venta al por menor de materiales de construcción", category: "Venta al por Menor", rate: 2.9, tags: ["ferretería", "corralón", "cemento", "arena", "ladrillo"] },
    { code: "475240", name: "Venta al por menor de artículos de ferretería", category: "Venta al por Menor", rate: 2.9, tags: ["ferretería", "herramienta", "tornillo", "clavo"] },
    { code: "475250", name: "Venta al por menor de pinturas y productos conexos", category: "Venta al por Menor", rate: 2.9, tags: ["pinturería", "pintura", "pincel", "rodillo"] },
    { code: "475300", name: "Venta al por menor de electrodomésticos", category: "Venta al por Menor", rate: 2.9, tags: ["electrodoméstico", "heladera", "televisor", "aire acondicionado", "cocina"] },
    { code: "475410", name: "Venta al por menor de muebles para el hogar", category: "Venta al por Menor", rate: 2.9, tags: ["mueblería", "mueble", "cama", "mesa", "silla", "colchón"] },
    { code: "476110", name: "Venta al por menor de libros", category: "Venta al por Menor", rate: 2.9, tags: ["librería", "libro", "apunte"] },
    { code: "476120", name: "Venta al por menor de artículos de librería y papelería", category: "Venta al por Menor", rate: 2.9, tags: ["librería", "cuaderno", "lapicera", "útil", "papelería"] },
    { code: "476200", name: "Venta al por menor de juguetes", category: "Venta al por Menor", rate: 2.9, tags: ["juguetería", "juguete", "regalo", "muñeca", "peluche"] },
    { code: "477110", name: "Venta al por menor de indumentaria", category: "Venta al por Menor", rate: 2.9, tags: ["ropa", "tienda", "pantalón", "remera", "vestido", "indumentaria", "boutique"] },
    { code: "477120", name: "Venta al por menor de calzado", category: "Venta al por Menor", rate: 2.9, tags: ["zapatería", "calzado", "zapatilla", "zapato"] },
    { code: "477210", name: "Venta al por menor de artículos de farmacia", category: "Venta al por Menor", rate: 2.9, tags: ["farmacia", "remedio", "medicamento", "perfume", "salud"] },
    { code: "477310", name: "Venta al por menor de productos ópticos", category: "Venta al por Menor", rate: 2.9, tags: ["óptica", "anteojo", "lente"] },

    // --- GASTRONOMÍA Y HOTELES (550000-560000) - 3.5% ---
    { code: "551022", name: "Servicios de alojamiento en hoteles", category: "Hotelería", rate: 3.5, tags: ["hotel", "hospedaje", "habitación", "cabaña", "motel", "alojamiento"] },
    { code: "561011", name: "Servicios de restaurantes y cantinas", category: "Gastronomía", rate: 3.5, tags: ["restaurante", "comida", "cena", "almuerzo", "gastronomía"] },
    { code: "561012", name: "Servicios de pizzerías y empanadas", category: "Gastronomía", rate: 3.5, tags: ["pizzería", "empanada", "comida", "delivery", "rotisería"] },
    { code: "561013", name: "Servicios de bares y confiterías", category: "Gastronomía", rate: 3.5, tags: ["bar", "café", "confitería", "trago", "cervecería", "pub"] },
    { code: "562091", name: "Servicios de cantinas", category: "Gastronomía", rate: 3.5, tags: ["cantina", "comedor", "club", "buffet"] },

    // --- TRANSPORTE Y LOGÍSTICA (490000-530000) - 2.9% ---
    { code: "492110", name: "Servicio de transporte automotor urbano y suburbano", category: "Transporte", rate: 2.9, tags: ["colectivo", "pasajero", "transporte", "urbano"] },
    { code: "492210", name: "Servicio de transporte automotor de cereales", category: "Transporte", rate: 2.9, tags: ["camión", "flete", "carga", "cereal"] },
    { code: "492221", name: "Servicio de transporte automotor de hacienda", category: "Transporte", rate: 2.9, tags: ["camión", "jaula", "hacienda", "vaca", "flete"] },
    { code: "492290", name: "Servicio de transporte automotor de cargas n.c.p.", category: "Transporte", rate: 2.9, tags: ["camión", "flete", "carga", "mudanza"] },
    { code: "492120", name: "Servicio de taxis y remises", category: "Transporte", rate: 2.9, tags: ["taxi", "remis", "pasajero", "transporte", "auto", "uber"] },

    // --- SERVICIOS FINANCIEROS (640000-660000) - 7.0% ---
    { code: "641930", name: "Servicios de banca minorista", category: "Servicios Financieros", rate: 7.0, tags: ["banco", "plazo fijo", "caja de ahorro", "financiera"] },
    { code: "642010", name: "Servicios de crédito n.c.p.", category: "Servicios Financieros", rate: 7.0, tags: ["préstamo", "crédito", "financiera", "dinero", "mutual"] },
    { code: "643009", name: "Servicios de fideicomisos y fondos", category: "Servicios Financieros", rate: 7.0, tags: ["fideicomiso", "fondo", "inversión", "financiera"] },
    { code: "649910", name: "Servicios de casas de cambio", category: "Servicios Financieros", rate: 7.0, tags: ["cambio", "dólar", "moneda", "financiera"] },
    { code: "662020", name: "Servicios de agencias de viaje", category: "Servicios Financieros", rate: 7.0, tags: ["turismo", "viaje", "pasaje", "excursión", "financiera"] }, // Agencias muchas veces caen en financiera o general 2.9, acá según NAES puede ir 7% por comisiones, asumo 7% por simplificación

    // --- SALUD (860000-880000) - 3.0% (5.0% si > $333.9M) ---
    { code: "861010", name: "Servicios de atención médica", category: "Salud", rate: 3.0, tags: ["médico", "clínica", "hospital", "sanatorio", "doctor", "consultorio"] },
    { code: "863110", name: "Servicios de atención médica ambulatoria", category: "Salud", rate: 3.0, tags: ["consultorio", "médico", "doctor", "pediatra", "cardiólogo"] },
    { code: "863120", name: "Servicios de atención odontológica", category: "Salud", rate: 3.0, tags: ["dentista", "odontólogo", "diente", "consultorio"] },
    { code: "863200", name: "Servicios de diagnóstico por imágenes", category: "Salud", rate: 3.0, tags: ["radiografía", "ecografía", "resonancia", "laboratorio", "clínica"] },
    { code: "863300", name: "Servicios en laboratorios de análisis clínicos", category: "Salud", rate: 3.0, tags: ["laboratorio", "análisis", "sangre", "bioquímico"] },

    // --- SERVICIOS PROFESIONALES Y GENERALES (690000-820000) - 2.9% ---
    { code: "691001", name: "Servicios jurídicos", category: "Servicios Profesionales", rate: 2.9, tags: ["abogado", "estudio jurídico", "ley", "juicio", "escribano"] },
    { code: "692000", name: "Servicios de contabilidad y auditoría", category: "Servicios Profesionales", rate: 2.9, tags: ["contador", "estudio contable", "impuesto", "auditor"] },
    { code: "711001", name: "Servicios de arquitectura", category: "Servicios Profesionales", rate: 2.9, tags: ["arquitecto", "plano", "diseño", "obra", "construcción"] },
    { code: "711002", name: "Servicios de ingeniería", category: "Servicios Profesionales", rate: 2.9, tags: ["ingeniero", "cálculo", "obra", "civil", "agrónomo"] },
    { code: "731009", name: "Servicios de publicidad", category: "Servicios", rate: 2.9, tags: ["publicidad", "marketing", "agencia", "diseño", "cartel"] },
    { code: "812100", name: "Servicios de limpieza general", category: "Servicios", rate: 2.9, tags: ["limpieza", "oficina", "mantenimiento"] },
    { code: "821100", name: "Servicios de centros de llamadas", category: "Servicios", rate: 2.9, tags: ["call center", "atención", "telefónica"] },
    { code: "951100", name: "Reparación de computadoras", category: "Servicios", rate: 2.9, tags: ["técnico", "pc", "reparación", "arreglo", "computadora", "notebook"] },
    { code: "951200", name: "Reparación de equipos de comunicación", category: "Servicios", rate: 2.9, tags: ["técnico", "celular", "teléfono", "reparación", "arreglo"] },
    { code: "952200", name: "Reparación de efectos personales y enseres domésticos", category: "Servicios", rate: 2.9, tags: ["electrodoméstico", "televisor", "heladera", "arreglo", "taller"] },
    { code: "952300", name: "Reparación de calzado", category: "Servicios", rate: 2.9, tags: ["zapatero", "calzado", "arreglo", "zapatilla"] },
    { code: "960201", name: "Servicios de peluquería", category: "Servicios", rate: 2.9, tags: ["peluquería", "corte", "pelo", "tintura", "barbería", "barbero"] },
    { code: "960202", name: "Servicios de tratamiento de belleza", category: "Servicios", rate: 2.9, tags: ["estética", "manicura", "masaje", "spa", "maquillaje"] },
    { code: "960300", name: "Servicios de pompas fúnebres", category: "Servicios", rate: 2.9, tags: ["funeraria", "sepelio", "cementerio", "velatorio"] },

    // --- CONSTRUCCIÓN (410000-430000) - 2.5% (Especial) ---
    { code: "410011", name: "Construcción de edificios", category: "Construcción", rate: 2.5, tags: ["constructora", "edificio", "casa", "obra", "albañil"] },
    { code: "421000", name: "Construcción de obras de infraestructura", category: "Construcción", rate: 2.5, tags: ["ruta", "calle", "puente", "civil", "obra pública"] },
    { code: "432110", name: "Instalación eléctrica", category: "Construcción", rate: 2.5, tags: ["electricista", "cable", "luz", "instalación"] },
    { code: "432200", name: "Instalación de gas, agua y sanitarios", category: "Construcción", rate: 2.5, tags: ["plomero", "gasista", "caño", "agua", "baño"] },
];
