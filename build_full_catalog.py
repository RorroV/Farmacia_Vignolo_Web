# -*- coding: utf-8 -*-
import os
import json
from PIL import Image

THUMBS_DIR = os.path.join('img', 'catalogo-thumbs')
SLIDES_DIR = os.path.join('img', 'img-catalogo')
os.makedirs(THUMBS_DIR, exist_ok=True)

def create_thumb(slide_fn, out_name, crop_box=None, mode='bottom_right', fallback='img/frasquito.jpg'):
    out_path = os.path.join(THUMBS_DIR, out_name)
    if os.path.exists(out_path):
        return out_path.replace('\\', '/')
        
    slide_path = os.path.join(SLIDES_DIR, slide_fn) if slide_fn else None
    if not slide_path or not os.path.exists(slide_path):
        return fallback.replace('\\', '/')

    try:
        im = Image.open(slide_path).convert('RGB')
        tw, th = 360, 210
        
        if mode == 'liposomal':
            crop = im.crop((110, 60, 470, 420))
            bg_col = (244, 248, 250)
            canvas = Image.new('RGB', (tw, th), bg_col)
            scale = 195.0 / crop.size[1]
            nw, nh = int(crop.size[0] * scale), int(crop.size[1] * scale)
            res = crop.resize((nw, nh), Image.Resampling.LANCZOS)
            canvas.paste(res, ((tw - nw)//2, (th - nh)//2))
        elif mode == 'custom' and crop_box:
            crop = im.crop(crop_box)
            bg_col = im.getpixel((crop_box[0], crop_box[1]))
            canvas = Image.new('RGB', (tw, th), bg_col)
            scale = min(340.0 / crop.size[0], 195.0 / crop.size[1])
            nw, nh = int(crop.size[0] * scale), int(crop.size[1] * scale)
            res = crop.resize((nw, nh), Image.Resampling.LANCZOS)
            canvas.paste(res, ((tw - nw)//2, (th - nh)//2))
        else:
            box = crop_box if crop_box else (350, 480, 580, 830)
            crop = im.crop(box)
            bg_col = im.getpixel((box[0], box[1]))
            canvas = Image.new('RGB', (tw, th), bg_col)
            scale = min(340.0 / crop.size[0], 195.0 / crop.size[1])
            nw, nh = int(crop.size[0] * scale), int(crop.size[1] * scale)
            res = crop.resize((nw, nh), Image.Resampling.LANCZOS)
            canvas.paste(res, ((tw - nw)//2, (th - nh)//2))

        canvas.save(out_path, 'JPEG', quality=92)
        return out_path.replace('\\', '/')
    except Exception as e:
        print(f"Error {slide_fn}: {e}")
        return fallback.replace('\\', '/')

# Master catalog list
CATALOG = [
    # ================= COSMETICA =================
    {
        "id": "serum-hialuronico",
        "category": "cosmetica",
        "badge": "Dermocosmética",
        "badge_class": "pill-terracotta",
        "title": "Serum Ácido Hialurónico Puro Contorno & Rostro",
        "subtitle": "Doble Peso Molecular & Reafirmante",
        "desc": "Hidratante intensivo y antiage de alta penetración. Previene y rellena arrugas de expresión, descongestiona bolsas y ojeras, y reafirma la estructura cutánea devolviendo elasticidad y tersura.",
        "actives": "Ácido Hialurónico (alto y bajo PM), Ceramidas, Colágeno, Elastina",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (6).png",
        "crop": (350, 580, 580, 890),
        "featured": True
    },
    {
        "id": "serum-botox",
        "category": "cosmetica",
        "badge": "Línea Antiage",
        "badge_class": "pill-terracotta",
        "title": "Serum Efecto Botox Antiage",
        "subtitle": "Péptidos Relajantes de Expresión",
        "desc": "Relaja las microcontracciones musculares de expresión emulando el efecto del botox. Disminuye la profundidad de arrugas periorbitales y frontales, estimulando la síntesis fisiológica de colágeno.",
        "actives": "Argireline, Leuphasyl, Lipomoist",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (33).png",
        "crop": (340, 540, 580, 880),
        "featured": True
    },
    {
        "id": "serum-vitamina-c",
        "category": "cosmetica",
        "badge": "Antioxidante Facial",
        "badge_class": "pill-terracotta",
        "title": "Serum Vitamina C + Ácido Hialurónico",
        "subtitle": "Luminosidad & Tono Homogéneo",
        "desc": "Potente antioxidante que combate radicales libres y fotoenvejecimiento. Devuelve vitalidad y luminosidad inmediata a la mirada, aclara manchas solares y unifica la textura del rostro.",
        "actives": "Vitamina C Liposomada, Ácido Hialurónico, Vitamina E",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (22).png",
        "crop": (340, 560, 580, 890),
        "featured": True
    },
    {
        "id": "serum-dmae",
        "category": "cosmetica",
        "badge": "Efecto Tensor",
        "badge_class": "pill-terracotta",
        "title": "Serum DMAE Efecto Tensor Reafirmante",
        "subtitle": "Firmeza Dérmica & Óvalo Facial",
        "desc": "Aumenta la firmeza y tonicidad dérmica de forma visible. Redefine el óvalo facial, cuello y contorno de ojos, combatiendo la flacidez y previniendo la formación de líneas gravitacionales.",
        "actives": "Dimetilaminoetanol (DMAE puro), Tensores vegetales",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (7).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "serum-arbutina",
        "category": "cosmetica",
        "badge": "Antimanchas",
        "badge_class": "pill-terracotta",
        "title": "Serum Arbutina Liposomal Blanqueador",
        "subtitle": "Despigmentante & Regenerador Cutáneo",
        "desc": "Inhibe la tirosinasa para regular la síntesis de melanina sin irritar. Aclara eficazmente manchas solares, melasma post-embarazo y secuelas hiperpigmentadas post-acné.",
        "actives": "Alfa-Arbutina Liposomal, Vitamina C, Ácido Kójico suave",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (31).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "serum-niacinamida",
        "category": "cosmetica",
        "badge": "Piel sin Manchas",
        "badge_class": "pill-terracotta",
        "title": "Serum Niacinamida Seborregulador",
        "subtitle": "Minimiza Poros & Calma Rojeces",
        "desc": "Regula la producción sebácea, desobstruye y minimiza poros dilatados. Calma rojeces e inflamación, combate brotes de acné y ayuda a uniformar el tono y textura general de la piel.",
        "actives": "Niacinamida (Vitamina B3 al 10%), Zinc PCA",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (44).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "serum-melatonina",
        "category": "cosmetica",
        "badge": "Reparador Nocturno",
        "badge_class": "pill-terracotta",
        "title": "Serum Melatonina Liposomal Nocturno",
        "subtitle": "Antioxidante & Regenerador Celular",
        "desc": "Activa las defensas antioxidantes enzimáticas endógenas mientras descansás. Repara el daño celular acumulado por el estrés ambiental y radiación, despertando una piel descansada y elástica.",
        "actives": "Melatonina Liposomal pura, Vitamina E vegetal",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (42).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "serum-retinol",
        "category": "cosmetica",
        "badge": "Renovación Celular",
        "badge_class": "pill-terracotta",
        "title": "Retinol Liposomal Serum Reparador",
        "subtitle": "Estimulación de Colágeno sin Irritación",
        "desc": "Estimula el recambio celular profundo y la biosíntesis dérmica de colágeno. Atenúa arrugas marcadas, uniforma la textura rugosa y mejora la densidad cutánea con excelente tolerancia dérmica.",
        "actives": "Retinol Liposomal puro biovectorizado, Pantenol",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (47).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "serum-coenzima-q10",
        "category": "cosmetica",
        "badge": "Antioxidante",
        "badge_class": "pill-terracotta",
        "title": "Nano Coenzima Q10 Liposomal Serum",
        "subtitle": "Energía Celular & Anti-radicales Libres",
        "desc": "Antioxidante mitocondrial que previene el estrés celular oxidativo. Recarga la energía biológica de la piel, protegiéndola contra la pérdida de elasticidad y el envejecimiento prematuro.",
        "actives": "Nano Coenzima Q10 Liposomal, Escualano vegetal",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (46).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "bruma-hialuronico",
        "category": "cosmetica",
        "badge": "Calmante Rosácea",
        "badge_class": "pill-terracotta",
        "title": "Bruma de Ácido Hialurónico & Agua Termal",
        "subtitle": "Hidratación Instantánea & Alivio Dérmico",
        "desc": "Hidratación rápida, descongestión y alivio refrescante para pieles con rosácea, tirantez o calor facial. Puede reaplicarse durante el día incluso sobre el maquillaje para calmar la reactividad dérmica.",
        "actives": "Ácido Hialurónico, Urea, Alantoína, Agua Termal",
        "presentation": "Frasco pulverizador 100ml",
        "slide": "Captura de pantalla (17).png",
        "crop": (340, 560, 580, 890),
        "featured": True
    },
    {
        "id": "emulsion-hialuronico",
        "category": "cosmetica",
        "badge": "Hidratación Profunda",
        "badge_class": "pill-terracotta",
        "title": "Emulsión con Ácido Hialurónico Reconstituyente",
        "subtitle": "Rellena Arrugas & Fortalece Barrera",
        "desc": "Humectación profunda y prolongada en base sedosa. Fortalece la barrera lipídica epidérmica, reconstituye el tejido y suaviza arrugas de expresión dejando un acabado aterciopelado no oleoso.",
        "actives": "Ácido Hialurónico, Emolientes eudérmicos, Vitamina E",
        "presentation": "Pote 50g",
        "slide": "Captura de pantalla (18).png",
        "crop": (300, 480, 580, 750),
        "featured": True
    },
    {
        "id": "emulsion-hidronutritiva",
        "category": "cosmetica",
        "badge": "Nutrición Facial",
        "badge_class": "pill-terracotta",
        "title": "Emulsión Hidronutritiva Facial",
        "subtitle": "Para Pieles Secas, Normales y Mixtas",
        "desc": "Nutre en profundidad restituyendo el equilibrio hídrico. Aporta suavidad inmediata, atenúa la descamación por frío o viento y recupera la luminosidad de pieles desvitalizadas.",
        "actives": "Factores de Hidratación Natural, Aceite de Jojoba, Vitaminas A y E",
        "presentation": "Frasco dosificador 100ml / Pote 50g",
        "slide": "Captura de pantalla (19).png",
        "crop": (300, 480, 580, 750),
        "featured": False
    },
    {
        "id": "emulsion-avena",
        "category": "cosmetica",
        "badge": "Piel Sensible",
        "badge_class": "pill-terracotta",
        "title": "Emulsión / Crema de Avena Coloidal",
        "subtitle": "Cuidado de Pieles Atópicas & Reactivas",
        "desc": "Especialmente desarrollada para pieles sensibles, hiperreactivas o con dermatitis. Alivia el prurito y la irritación, hidrata profundamente y restaura la flexibilidad cutánea sin perfumes agresivos.",
        "actives": "Avena coloidal pura, Urea medicinal, Alantoína, Vitaminas A y D",
        "presentation": "Emulsión 200ml / Crema 100g",
        "slide": "Captura de pantalla (20).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "crema-flor-de-loto",
        "category": "cosmetica",
        "badge": "Regeneradora",
        "badge_class": "pill-terracotta",
        "title": "Crema Regeneradora con Flor de Loto",
        "subtitle": "Nutrición Celular & Reparación Dérmica",
        "desc": "Extracto botánico de flor de loto combinado con provitamina B5. Nutre intensamente, favorece la regeneración de la piel agredida por cambios climáticos y atenúa signos de cansancio facial.",
        "actives": "Extracto de Flor de Loto, Provitamina B5 (Pantenol), Vitamina E",
        "presentation": "Pote 50g",
        "slide": "Captura de pantalla (21).png",
        "crop": (300, 480, 580, 750),
        "featured": False
    },
    {
        "id": "locion-limpieza",
        "category": "cosmetica",
        "badge": "Limpieza Facial",
        "badge_class": "pill-terracotta",
        "title": "Loción de Limpieza Facial Sin Enjuague",
        "subtitle": "Extractos Botánicos & Agua Termal",
        "desc": "Limpia y desmaquilla respetando la flora y el manto hidrolipídico. Deja el rostro fresco, purificado y tonificado sin sensación de tirantez ni necesidad de enjuagar con agua calcárea.",
        "actives": "Aloe Vera, Caléndula, Saponaria, Tomillo, Romero, Agua Termal",
        "presentation": "Frasco 125ml",
        "slide": "Captura de pantalla (23).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "agua-termal",
        "category": "cosmetica",
        "badge": "Descongestiva",
        "badge_class": "pill-terracotta",
        "title": "Agua Termal Cosmética Facial",
        "subtitle": "Minerales Calmantes & Hidratantes",
        "desc": "Rica en oligoelementos esenciales. Brinda una bruma refrescante que descongestiona rojeces, calma la piel tras la limpieza, el afeitado o la exposición solar y fija el maquillaje.",
        "actives": "Agua termal pura rica en silicio, magnesio, calcio y zinc",
        "presentation": "Frasco spray 125ml",
        "slide": "Captura de pantalla (28).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "crema-corporal-reductora",
        "category": "cosmetica",
        "badge": "Modeladora",
        "badge_class": "pill-terracotta",
        "title": "Crema Corporal Reductora Anticelulitis",
        "subtitle": "Acción Termogénica & Drenaje Linfático",
        "desc": "Favorece la movilización de grasas localizadas y el drenaje de líquidos retenidos. Mejora visiblemente la textura de piel de naranja, dejando la piel más firme, elástica y tonificada.",
        "actives": "Pimienta de Cayena, Centella Asiática, Jengibre, Ginkgo, L-Carnitina, Cafeína",
        "presentation": "Pote 200g",
        "slide": "Captura de pantalla (30).png",
        "crop": (300, 480, 580, 750),
        "featured": False
    },
    {
        "id": "crema-venotonica",
        "category": "cosmetica",
        "badge": "Piernas Cansadas",
        "badge_class": "pill-terracotta",
        "title": "Crema Venotónica Vasculoprotectora",
        "subtitle": "Alivio de Pesadez, Várices y Edemas",
        "desc": "Acción venotónica, vasoprotectora y descongestiva inmediata. Tonifica el tono venoso de los miembros inferiores, alivia el ardor y la pesadez en piernas y atenúa la apariencia de arañitas.",
        "actives": "Castaño de Indias, Ginkgo Biloba, Hammamelis, Ruscus, Árnica",
        "presentation": "Frasco pump 200ml",
        "slide": "Captura de pantalla (37).png",
        "crop": (360, 630, 580, 900),
        "featured": True
    },
    {
        "id": "aceite-ricino",
        "category": "cosmetica",
        "badge": "100% Vegano",
        "badge_class": "pill-terracotta",
        "title": "Aceite de Ricino Vegetal Puro",
        "subtitle": "Fortalecedor de Pestañas, Cejas & Cabello",
        "desc": "Aceite puro de ricino prensado en frío. Nutre intensamente los folículos pilosos promoviendo el engrosamiento de pestañas y cejas, repara puntas resecas y suaviza zonas secas.",
        "actives": "Ricinus communis seed oil 100% puro y virgen",
        "presentation": "Frasco gotero 30ml / 60ml",
        "slide": "Captura de pantalla (38).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },
    {
        "id": "locion-calaguala",
        "category": "cosmetica",
        "badge": "Dermatológica",
        "badge_class": "pill-terracotta",
        "title": "Loción de Calaguala (Vitiligo & Psoriasis)",
        "subtitle": "Inmunomodulador Cutáneo Natural",
        "desc": "Extracto concentrado de Polypodium leucotomos. Estimula la repigmentación y modula la reactividad inmunitaria dérmica en pacientes con vitiligo, eccemas crónicos o placas de psoriasis.",
        "actives": "Extracto de Calaguala (Polypodium leucotomos) puro",
        "presentation": "Frasco loción 100ml",
        "slide": "Captura de pantalla (9).png",
        "crop": (340, 560, 580, 890),
        "featured": False
    },

    # ================= FITOTERAPIA =================
    {
        "id": "tintura-equinacea",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Equinácea Tintura Madre Preventiva Antigripal",
        "subtitle": "Inmunoestimulante & Antiviral Amplio",
        "desc": "Poderosa tintura botánica que refuerza las defensas naturales. Evita resfríos, combate estados gripales estacionales y ejerce propiedades bacteriostáticas e inmunoestimulantes probadas.",
        "actives": "Echinacea purpurea extracto hidroalcohólico estandarizado",
        "presentation": "Frasco gotero 60ml",
        "slide": "Captura de pantalla (59).png",
        "crop": (360, 460, 580, 820),
        "featured": True
    },
    {
        "id": "capsulas-equinacea-vitc",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Cápsulas de Equinácea + Vitamina C",
        "subtitle": "Defensa Inmune Celular Reforzada",
        "desc": "Doble acción protectora en cápsulas vegetales. Estimula los glóbulos blancos y la resistencia de las mucosas frente a infecciones virales invernales y cambios de temperatura.",
        "actives": "Extracto de Equinácea 350mg + Vitamina C pura 500mg",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (61).png",
        "crop": (340, 600, 580, 880),
        "featured": False
    },
    {
        "id": "jarabe-hierbas",
        "category": "fitoterapia",
        "badge": "Vías Respiratorias",
        "badge_class": "pill-sage",
        "title": "Jarabe de Hierbas para Vías Respiratorias",
        "subtitle": "Antitusivo, Expectorante & Mucolítico",
        "desc": "Fórmula tradicional de hierbas expectorantes y antiespasmódicas. Suaviza cuerdas vocales, alivia la tos seca o con flema y descongestiona los bronquios sin aditivos sintéticos.",
        "actives": "Ambay, Chañar, Tomillo, Eucalipto, Miel botánica pura",
        "presentation": "Frasco jarabe 125ml",
        "slide": "Captura de pantalla (58).png",
        "crop": (330, 600, 580, 880),
        "featured": True
    },
    {
        "id": "melena-de-leon",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Melena de León (Hongo Adaptógeno)",
        "subtitle": "Eje Intestino-Cerebro & Neuroplasticidad",
        "desc": "Hongo nootrópico que estimula el factor de crecimiento nervioso (NGF). Mejora la memoria, concentración y procesos cognitivos. Actúa como prebiótico clave para regenerar la microbiota y digestión.",
        "actives": "Hericium erinaceus cuerpo fructífero concentrado 100% puro",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (65).png",
        "crop": (320, 720, 580, 900),
        "featured": True
    },
    {
        "id": "sangre-de-drago",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Sangre de Drago (Cicatrizante & Gastroprotector)",
        "subtitle": "Regenerador de Mucosa Gástrica e Intestinal",
        "desc": "Resina amazónica pura con acción cicatrizante insuperable. Indicada para gastritis erosiva, úlceras gástricas, colon irritable y Helicobacter pylori, además de regenerar heridas cutáneas.",
        "actives": "Croton lechleri resina botánica pura 100% (taspina natural)",
        "presentation": "Frasco gotero 30ml",
        "slide": "Captura de pantalla (66).png",
        "crop": (350, 480, 580, 830),
        "featured": True
    },
    {
        "id": "tintura-venotonica",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Tintura Venotónica Circulatoria",
        "subtitle": "Retorno Venoso & Alivio de Várices",
        "desc": "Sinergia botánica de extractos ricos en escina y bioflavonoides. Alivia la pesadez de piernas, reduce el edema en tobillos y fortalece las paredes venosas de personas con várices.",
        "actives": "Castaño de Indias, Ginkgo Biloba, Hammamelis virginiana",
        "presentation": "Frasco gotero 60ml",
        "slide": "Captura de pantalla (64).png",
        "crop": (350, 480, 580, 830),
        "featured": False
    },
    {
        "id": "vinagre-manzana",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Vinagre de Manzana en Cápsulas (Probiótico)",
        "subtitle": "Digestión, Glucosa & Control Lipídico",
        "desc": "Aporta los beneficios enzimáticos y probióticos del vinagre de manzana orgánico con 'la madre'. Favorece la digestión gástrica, equilibra la glucosa y lípidos sin dañar el esmalte dental.",
        "actives": "Vinagre de manzana fermentado orgánico micronizado",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (60).png",
        "crop": (340, 600, 580, 880),
        "featured": True
    },
    {
        "id": "clorofila-liquida",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Clorofila Líquida Liposoluble Suplemento",
        "subtitle": "Desintoxicante, Digestivo & Alcalinizante",
        "desc": "Purifica el organismo, alcaliniza los fluidos internos y oxigena las células. Promueve la salud digestiva, estimula la eliminación de toxinas y neutraliza olores corporales de manera natural.",
        "actives": "Clorofilina vegetal pura hidrosoluble de alfalfa",
        "presentation": "Frasco 100ml / Gotas concentradas",
        "slide": "Captura de pantalla (57).png",
        "crop": (350, 480, 580, 830),
        "featured": False
    },
    {
        "id": "chlorella",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Chlorella Alga Desintoxicante",
        "subtitle": "Eliminación de Metales Pesados & Detox Hepático",
        "desc": "Alga unicelular de pared celular abierta. Actúa como quelante natural absorbiendo toxinas y metales pesados en el intestino, purificando la sangre y apoyando la función hepática.",
        "actives": "Chlorella pyrenoidosa pura 100% microalgas",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (63).png",
        "crop": (340, 600, 580, 880),
        "featured": False
    },
    {
        "id": "gotas-fitoreductoras",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Gotas Fitoreductoras & Drenantes",
        "subtitle": "Metabolismo Lipídico & Saciante Natural",
        "desc": "Combinación fitoterapéutica para complementar planes de control de peso. Estimula la termogénesis, combate la retención de líquidos y modula el apetito de origen nervioso.",
        "actives": "Garcinia Cambogia, Centella Asiática, Fucus, Hisopo, Marrubio",
        "presentation": "Frasco gotero 60ml",
        "slide": "Captura de pantalla (54).png",
        "crop": (350, 480, 580, 830),
        "featured": False
    },
    {
        "id": "name-silvestre",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Ñame Silvestre (Estrógeno Natural)",
        "subtitle": "Precursor Hormonal para el Climaterio",
        "desc": "Rico en diosgenina, precursor de hormonas esteroideas naturales. Alivia sofocos, sudoración nocturna, sequedad y cambios anímicos durante la perimenopausia y menopausia.",
        "actives": "Dioscorea villosa extracto botánico estandarizado",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (67).png",
        "crop": (340, 600, 580, 880),
        "featured": False
    },
    {
        "id": "cimicifuga",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Cimicífuga Racemosa (Alivia la Menopausia)",
        "subtitle": "Terapia Herbal sin Hormonas Sintéticas",
        "desc": "Tratamiento fitoterapéutico de referencia para el alivio de las alteraciones neurovegetativas del climaterio: sofocos bruscos, insomnio, irritabilidad y dolores articulares leves.",
        "actives": "Cimicifuga racemosa extracto seco estandarizado",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (55).png",
        "crop": (340, 600, 580, 880),
        "featured": False
    },
    {
        "id": "tintura-bardana",
        "category": "fitoterapia",
        "badge": "Depurativo",
        "badge_class": "pill-sage",
        "title": "Tintura Madre de Bardana Colagogo",
        "subtitle": "Depurativo Hepático & Afecciones Cutáneas",
        "desc": "Estimula el flujo biliar y la eliminación renal de toxinas. Limpia la sangre y depura la piel en casos de acné juvenil, eccemas, forúnculos y sobrecarga digestiva.",
        "actives": "Arctium lappa extracto hidroalcohólico botánico",
        "presentation": "Frasco gotero 60ml",
        "slide": "Captura de pantalla (52).png",
        "crop": (350, 480, 580, 830),
        "featured": False
    },
    {
        "id": "aceite-menta",
        "category": "fitoterapia",
        "badge": "100% Vegano",
        "badge_class": "pill-sage",
        "title": "Aceite de Menta Piperita Destilada",
        "subtitle": "Digestivo, Antiespasmódico & Cefaleas",
        "desc": "Tónico digestivo contra náuseas, pesadez y flatulencias. Aplicado tópicamente en sienes y nuca ofrece un alivio vasoconstrictor refrescante frente a jaquecas tensionales.",
        "actives": "Mentha piperita aceite esencial 100% puro",
        "presentation": "Frasco gotero 15ml / 30ml",
        "slide": "Captura de pantalla (68).png",
        "crop": (350, 480, 580, 830),
        "featured": False
    },

    # ================= FORMULAS MAGISTRALES =================
    {
        "id": "dhea-juventud",
        "category": "magistrales",
        "badge": "Fórmula Magistral",
        "badge_class": "pill-gold",
        "title": "DHEA (Hormona de la Juventud)",
        "subtitle": "Suplemento Antiedad & Vitalidad",
        "desc": "Precursor hormonal dehidroepiandrosterona formulado con pureza analítica. Preserva la masa muscular y ósea, incrementa la energía psicofísica diaria, modula la insulina y mejora la vitalidad general.",
        "actives": "Prasterona (DHEA) grado farmacéutico 25mg / 50mg",
        "presentation": "Frasco x 30/60 cápsulas magistrales",
        "slide": "Captura de pantalla (74).png",
        "crop": (340, 620, 580, 900),
        "featured": True
    },
    {
        "id": "5htp-triptofano",
        "category": "magistrales",
        "badge": "Fórmula Magistral",
        "badge_class": "pill-gold",
        "title": "5-HTP Triptófano (Precursor de Serotonina)",
        "subtitle": "Bienestar Anímico, Sueño & Ansiedad",
        "desc": "Actúa directamente en el sistema nervioso aumentando la producción natural de serotonina. Regula el estado de ánimo, combate la ansiedad vespertina y favorece el descanso nocturno reparador.",
        "actives": "5-Hidroxitriptófano calidad USP farmacéutica",
        "presentation": "Cápsulas magistrales o solución sublingual",
        "slide": "Captura de pantalla (75).png",
        "crop": (340, 600, 580, 880),
        "featured": True
    },
    {
        "id": "ovulos-borico",
        "category": "magistrales",
        "badge": "Cuidado Femenino",
        "badge_class": "pill-gold",
        "title": "Óvulos de Ácido Bórico Antisépticos",
        "subtitle": "Restaura pH Vaginal en Candidiasis & Vaginosis",
        "desc": "Tratamiento de elección para restablecer el pH ácido fisiológico vaginal. Antiséptico eficaz frente a candidiasis vulvovaginal recurrente y vaginosis bacteriana que no ceden a antimicóticos convencionales.",
        "actives": "Ácido Bórico farmacopea oficial 600mg en masa hidrófila suave",
        "presentation": "Caja x 10 óvulos vaginales",
        "slide": "Captura de pantalla (70).png",
        "crop": (330, 750, 580, 900),
        "featured": True
    },
    {
        "id": "ovulos-calendula",
        "category": "magistrales",
        "badge": "Cuidado Femenino",
        "badge_class": "pill-gold",
        "title": "Óvulos de Caléndula, Equinácea & Malva",
        "subtitle": "Antiséptico Natural, Cicatrizante & Resequedad",
        "desc": "Poderosa acción desinflamante, antiséptica y regeneradora de la mucosa íntima femenina. Calma el ardor, cicatriza microlesiones y previene la proliferación de bacterias u hongos indeseados.",
        "actives": "Extractos glicólicos de Caléndula, Equinácea y Malva",
        "presentation": "Caja x 10 óvulos vaginales",
        "slide": "Captura de pantalla (69).png",
        "crop": (320, 740, 580, 900),
        "featured": True
    },
    {
        "id": "capsulas-medida",
        "category": "magistrales",
        "badge": "Fórmula Magistral",
        "badge_class": "pill-gold",
        "title": "Cápsulas Magistrales Personalizadas a Medida",
        "subtitle": "Dosificación Milimétrica con Prescripción",
        "desc": "Elaboración de fórmulas individuales cumpliendo con exactitud la prescripción de tu médico especialista. Opciones libres de gluten, lactosa y colorantes para pacientes sensibles o veterinaria.",
        "actives": "Monofármacos o asociaciones magistrales según receta",
        "presentation": "Frasco cápsulas rotulado bajo normas GMP",
        "slide": "Captura de pantalla (72).png",
        "crop": None,
        "fallback": "img/Alcohol.JPG",
        "featured": True
    },
    {
        "id": "cremas-medicas",
        "category": "magistrales",
        "badge": "Dermatología Médica",
        "badge_class": "pill-gold",
        "title": "Cremas, Geles & Pomadas Dermatológicas Médicas",
        "subtitle": "Terapéutica Cutánea bajo Receta",
        "desc": "Fórmulas dermatológicas con activos puros: tretinoína, hidroquinona, urea al 10/20/40%, corticoides tópicos, ácido glicólico y antimicrobianos en vehículos testeados hipoalergénicos.",
        "actives": "Vehículos eudérmicos con principios activos certificados",
        "presentation": "Potes y pomos de 30g a 250g",
        "slide": None,
        "crop": None,
        "fallback": "img/textura2.jpg",
        "featured": False
    },
    {
        "id": "jarabes-suspensiones",
        "category": "magistrales",
        "badge": "Líquidos Orales",
        "badge_class": "pill-gold",
        "title": "Jarabes & Suspensiones Orales Magistrales",
        "subtitle": "Adaptación Pediátrica & Geriátrica",
        "desc": "Soluciones líquidas preparadas a medida para pacientes con problemas de deglución, niños o ancianos. Fórmulas libres de azúcar aptas para diabéticos y saborizadas con aromas agradables.",
        "actives": "Jarabe simple o aromatizado con fármacos prescritos",
        "presentation": "Frasco ámbar 120ml / 250ml con vaso dosificador",
        "slide": None,
        "crop": None,
        "fallback": "img/frasquito.jpg",
        "featured": False
    },

    # ================= SUPLEMENTOS =================
    {
        "id": "treonato-magnesio",
        "category": "suplementos",
        "badge": "Línea Nootrópica",
        "badge_class": "pill-mustard",
        "title": "Treonato de Magnesio (Magtein)",
        "subtitle": "Máxima Absorción Cerebral, Memoria & Sueño",
        "desc": "La única sal de magnesio capaz de atravesar eficientemente la barrera hematoencefálica. Aumenta la densidad sináptica, optimiza la memoria a corto y largo plazo y promueve el descanso profundo.",
        "actives": "L-Treonato de Magnesio 100% puro grado analítico",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (99).png",
        "crop": (340, 610, 580, 880),
        "featured": True
    },
    {
        "id": "curcumina-liposomal",
        "category": "suplementos",
        "badge": "Línea Liposomal",
        "badge_class": "pill-mustard",
        "title": "Curcumina Liposomal de Alta Biodisponibilidad",
        "subtitle": "Potente Antiinflamatorio Celular & Articular",
        "desc": "La encapsulación liposomal multiplica su absorción hasta 20 veces. Evita el envejecimiento celular, frena la inflamación osteoarticular, protege el corazón y promueve la formación de colágeno.",
        "actives": "Curcumina Liposomal con fosfolípidos puros de soja no-GMO",
        "presentation": "Frasco 150ml suspensión oral líquida",
        "slide": "Captura de pantalla (100).png",
        "mode": "liposomal",
        "featured": True
    },
    {
        "id": "glutation-liposomal",
        "category": "suplementos",
        "badge": "Línea Liposomal",
        "badge_class": "pill-mustard",
        "title": "Glutatión Liposomal (Antioxidante Maestro)",
        "subtitle": "Neutraliza Radicales Libres & Detox Hepático",
        "desc": "El mayor antioxidante intracelular humano en formato liposomal. Desintoxica metales pesados en el hígado, fortalece la función inmune celular y combate el daño mitocondrial del envejecimiento.",
        "actives": "L-Glutatión Reducido (GSH) en nanosferas liposomales",
        "presentation": "Frasco 150ml suspensión oral líquida",
        "slide": "Captura de pantalla (101).png",
        "mode": "liposomal",
        "featured": True
    },
    {
        "id": "vitamina-c-liposomal",
        "category": "suplementos",
        "badge": "Línea Liposomal",
        "badge_class": "pill-mustard",
        "title": "Vitamina C Liposomal (Absorción Celular Plasmática)",
        "subtitle": "Máxima Potencia Inmune sin Molestias Gástricas",
        "desc": "Vitamina C que ingresa directamente al torrente sanguíneo a nivel celular sin acidez ni límite de saturación gástrica. Estimula el sistema inmunológico y la biosíntesis fisiológica de colágeno.",
        "actives": "Ácido L-Ascórbico Liposomal en bicapa fosfolipídica",
        "presentation": "Frasco 150ml suspensión oral líquida",
        "slide": "Captura de pantalla (102).png",
        "mode": "liposomal",
        "featured": True
    },
    {
        "id": "complejo-si-liposomal",
        "category": "suplementos",
        "badge": "Línea Liposomal",
        "badge_class": "pill-mustard",
        "title": "Complejo SI Liposomal (Sistema Inmune Total)",
        "subtitle": "Vitaminas C, D, E + Zinc Liposomados",
        "desc": "Fórmula integral de refuerzo inmunitario. La acción conjunta de Vitaminas C, D3, E y Zinc quelatado liposomados blinda al organismo frente a agentes infecciosos y refuerza la respuesta celular.",
        "actives": "Vitamina C, Vitamina D3, Vitamina E y Zinc Liposomado",
        "presentation": "Frasco 150ml suspensión oral líquida",
        "slide": "Captura de pantalla (103).png",
        "mode": "liposomal",
        "featured": True
    },
    {
        "id": "hierro-liposomal",
        "category": "suplementos",
        "badge": "Línea Liposomal",
        "badge_class": "pill-mustard",
        "title": "Hierro Liposomal (Alta Tolerancia)",
        "subtitle": "Glóbulos Rojos sin Estreñimiento ni Acidez",
        "desc": "Hierro microencapsulado que no entra en contacto directo con la mucosa gástrica. Corrige la anemia ferropénica y el cansancio sin provocar malestar estomacal, náuseas ni sabor metálico.",
        "actives": "Pirofosfato Férrico Liposomal microencapsulado",
        "presentation": "Frasco 150ml suspensión oral líquida",
        "slide": "Captura de pantalla (104).png",
        "mode": "liposomal",
        "featured": False
    },
    {
        "id": "ashwagandha",
        "category": "suplementos",
        "badge": "Adaptógeno Natural",
        "badge_class": "pill-mustard",
        "title": "Ashwagandha KSM-66 (Anti-Estrés)",
        "subtitle": "Calma Cerebral, Reduce Cortisol & Fatiga",
        "desc": "Adaptógeno ayurvédico estandarizado. Calma la sobreexcitación del cerebro, modula los niveles de cortisol por estrés prolongado, combate la fatiga suprarrenal y equilibra la presión arterial.",
        "actives": "Withania somnifera extracto estandarizado al 5% withanólidos",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (89).png",
        "crop": (340, 610, 580, 880),
        "featured": True
    },
    {
        "id": "l-glutamina",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "L-Glutamina Pura (Mucosa Intestinal & Flora)",
        "subtitle": "Regenera Epitelio Intestinal & Masa Muscular",
        "desc": "Aminoácido esencial para el trofismo del tracto digestivo. Protege y sella el revestimiento de los intestinos (permeabilidad intestinal), equilibra el pH y acelera la recuperación física.",
        "actives": "L-Glutamina micronizada 100% vegetal pura",
        "presentation": "Envase polvo 250g o Frasco x 60 cápsulas",
        "slide": "Captura de pantalla (93).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "vitamina-k2",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Vitamina K2 (Menaquinona MK-7)",
        "subtitle": "Fijación de Calcio en Huesos & Salud Arterial",
        "desc": "Dirige y fija el calcio directamente en el tejido óseo impidiendo su depósito patológico en paredes arteriales. Previene la osteoporosis, la calcificación vascular y cuida la salud cardiovascular.",
        "actives": "Vitamina K2 natural (MK-7 trans) 100mcg",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (78).png",
        "crop": (340, 610, 580, 880),
        "featured": True
    },
    {
        "id": "vitamina-d3",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Vitamina D3 Esencial (Colecalciferol)",
        "subtitle": "Metabolismo Óseo, Inmunidad & Músculos",
        "desc": "Nutriente esencial indispensable para la absorción intestinal del calcio y la activación de las defensas inmunes. Esencial para la salud ósea, la prevención de caídas y la fuerza muscular.",
        "actives": "Vitamina D3 (Colecalciferol) 2000 UI / 5000 UI",
        "presentation": "Cápsulas blandas o frasco gotero",
        "slide": "Captura de pantalla (81).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "zinc-quelatado",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Zinc Quelatado Mineral Esencial",
        "subtitle": "Defensas Inmunes, Piel & Cicatrización",
        "desc": "Equilibra y refuerza el sistema inmunológico, interviene en la síntesis de colágeno y cicatrización cutánea, regula la producción de grasa facial y fortalece cabello y uñas quebradizas.",
        "actives": "Bisglicinato de Zinc quelatado de alta absorción",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (82).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "colageno-hidrolizado",
        "category": "suplementos",
        "badge": "Articulaciones",
        "badge_class": "pill-mustard",
        "title": "Colágeno Hidrolizado Compuesto (Magnesio + Vit C)",
        "subtitle": "Reconstituyente Articular & Firmeza Dérmica",
        "desc": "Péptidos bioactivos de colágeno potenciados con citrato de magnesio y vitamina C. Disminuye la rigidez y dolor articular, nutre ligamentos y tendones, y devuelve elasticidad a la piel.",
        "actives": "Colágeno hidrolizado puro, Magnesio asimilable, Ácido Ascórbico",
        "presentation": "Pote 300g polvo soluble / Cápsulas",
        "slide": "Captura de pantalla (88).png",
        "crop": (340, 610, 580, 880),
        "featured": True
    },
    {
        "id": "magnesio-quelatado",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Magnesio Quelatado / Citrato Suplemento",
        "subtitle": "Relajación Muscular, Anti-calambres & Energía",
        "desc": "Favorece la relajación muscular previniendo calambres nocturnos y contracturas. Participa en más de 300 reacciones enzimáticas, apoya el metabolismo de carbohidratos y el sistema nervioso.",
        "actives": "Citrato y Bisglicinato de Magnesio 100% vegano",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (87).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "psyllium-husk",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Psyllium Husk Fibra Laxante & Prebiótica",
        "subtitle": "Tránsito Intestinal & Flora Benéfica",
        "desc": "Fibra vegetal soluble que absorbe agua formando un gel emoliente suave. Regula el estreñimiento crónico sin irritar el colon y actúa como alimento sustrato para bacterias probióticas benéficas.",
        "actives": "Plantago ovata cáscara de semilla molida pura",
        "presentation": "Envase 200g polvo soluble",
        "slide": "Captura de pantalla (94).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "maca-andina",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Maca Peruana Energizante Natural",
        "subtitle": "Vigorizante Físico, Vitalidad & Fertilidad",
        "desc": "Reconstituyente psicofísico adaptógeno para ambos sexos. Estimula la vitalidad y energía diaria, combate el agotamiento físico y mental y equilibra el sistema hormonal y reproductivo.",
        "actives": "Lepidium meyenii raíz gelatinizada peruana pura",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (97).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "espirulina",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Espirulina Alga Superalimento Celular",
        "subtitle": "Aminoácidos Esenciales, Hierro & Vitalidad",
        "desc": "Microalga rica en clorofila, proteínas vegetales completas y micronutrientes. Combate el cansancio y la fatiga mental, promueve la recuperación celular y apoya planes nutricionales.",
        "actives": "Arthrospira platensis 100% pura certificada",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (80).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "omega-3",
        "category": "suplementos",
        "badge": "Cardioprotector",
        "badge_class": "pill-mustard",
        "title": "Omega 3 Ácido Graso Esencial EPA/DHA",
        "subtitle": "Antiinflamatorio, Salud Cardíaca & Cerebral",
        "desc": "Ácidos grasos poliinsaturados purificados por destilación molecular. Reducen triglicéridos, modulan la inflamación celular crónica y preservan la agilidad mental y salud cardiovascular.",
        "actives": "Aceite de pescado salvaje purificado (EPA 180mg / DHA 120mg)",
        "presentation": "Frasco x 60 cápsulas blandas",
        "slide": "Captura de pantalla (83).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "resveratrol",
        "category": "suplementos",
        "badge": "100% Vegano",
        "badge_class": "pill-mustard",
        "title": "Resveratrol Trans (Fuente de la Juventud)",
        "subtitle": "Antioxidante Celular & Salud Vascular",
        "desc": "Polifenol antioxidante que protege las células frente a los radicales libres. Ayuda a inhibir el envejecimiento celular prematuro, apoya el endotelio arterial y reduce el colesterol oxidado.",
        "actives": "Polygonum cuspidatum extracto estandarizado en trans-resveratrol",
        "presentation": "Frasco x 60 cápsulas vegetales",
        "slide": "Captura de pantalla (53).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "betacaroteno",
        "category": "suplementos",
        "badge": "Antioxidante",
        "badge_class": "pill-mustard",
        "title": "Betacaroteno Natural Provitamina A",
        "subtitle": "Aliado de la Piel, Visión & Antioxidante",
        "desc": "Poderoso antioxidante ocular y protector dérmico frente a la radiación solar. Estimula la melanina cutánea y preserva la salud de la retina y las mucosas de todo el organismo.",
        "actives": "Betacaroteno natural extraído de microalgas Dunaliella salina",
        "presentation": "Frasco x 60 cápsulas",
        "slide": "Captura de pantalla (86).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },
    {
        "id": "agua-de-mar",
        "category": "suplementos",
        "badge": "Mineralizante",
        "badge_class": "pill-mustard",
        "title": "Agua de Mar Isotónica & Hipertónica",
        "subtitle": "Bebida Hidratante, 78 Minerales & pH Alcalino",
        "desc": "Agua oceánica pura microfiltrada en frío. Rehidrata y remineraliza el medio intracelular, equilibra el pH orgánico, previene calambres por golpe de calor y facilita la inmunidad celular.",
        "actives": "Agua de mar microfiltrada con oligoelementos naturales completos",
        "presentation": "Botella 500ml / 1 Litro",
        "slide": "Captura de pantalla (113).png",
        "crop": (340, 610, 580, 880),
        "featured": False
    },

    # ================= FLORES DE BACH =================
    {
        "id": "rescue-remedy",
        "category": "flores",
        "badge": "Terapia Floral",
        "badge_class": "pill-lilac",
        "title": "Fórmula de Rescate (Rescue Remedy Dr. Bach)",
        "subtitle": "Para Crisis, Pánico, Angustia Aguda & Shock",
        "desc": "La clásica combinación de emergencia formulada por el Dr. Edward Bach. Calma la angustia aguda, disipa el shock emocional, alivia la sensación de opresión y devuelve el equilibrio interior.",
        "actives": "Cherry Plum, Clematis, Impatiens, Rock Rose, Star of Bethlehem",
        "presentation": "Frasco gotero ámbar 30ml",
        "slide": None,
        "crop": None,
        "fallback": "img/textura1.jpg",
        "featured": True
    },
    {
        "id": "flores-personalizadas",
        "category": "flores",
        "badge": "Terapia Floral",
        "badge_class": "pill-lilac",
        "title": "Flores de Bach Preparadas a Medida",
        "subtitle": "Combinación Individualizada según Consulta",
        "desc": "Elaboración magistral en el momento con hasta 6 esencias florales prescritas por terapeutas o adaptadas a tu vivencia: estrés, duelos, miedos, timidez, intolerancia o sobrecarga mental.",
        "actives": "Esencias florales originales concentradas de Bach en vehículo purificado",
        "presentation": "Frasco gotero ámbar 30ml con precinto de seguridad",
        "slide": None,
        "crop": None,
        "fallback": "img/frasquito.jpg",
        "featured": True
    },
    {
        "id": "flores-buen-dormir",
        "category": "flores",
        "badge": "Terapia Floral",
        "badge_class": "pill-lilac",
        "title": "Fórmula Floral para el Buen Dormir & Relajación",
        "subtitle": "Paz Mental Nocturna sin Somnolencia Residual",
        "desc": "Indicada para mentes inquietas que dan vueltas a los problemas en la cama. Desconecta el diálogo mental repetitivo, apacigua la tensión nerviosa y facilita un sueño fisiológico y profundo.",
        "actives": "White Chestnut, Agrimony, Rock Rose, Impatiens, Vervain",
        "presentation": "Frasco gotero ámbar 30ml",
        "slide": None,
        "crop": None,
        "fallback": "img/frasquito.jpg",
        "featured": True
    },
    {
        "id": "flores-concentracion",
        "category": "flores",
        "badge": "Terapia Floral",
        "badge_class": "pill-lilac",
        "title": "Fórmula Floral Concentración & Exámenes",
        "subtitle": "Foco Intelectual, Memoria & Seguridad",
        "desc": "Favorece la concentración sostenida durante jornadas de estudio o trabajo exigente. Aleja la dispersión mental y combate el bloqueo emocional antes de rendir exámenes o pruebas.",
        "actives": "Clematis, Larch, Elm, Chestnut Bud, Hornbeam",
        "presentation": "Frasco gotero ámbar 30ml",
        "slide": None,
        "crop": None,
        "fallback": "img/mortero.JPG",
        "featured": False
    },

    # ================= HOMEOPATIA =================
    {
        "id": "globulos-homeopaticos",
        "category": "homeopatia",
        "badge": "Homeopatía Oficinal",
        "badge_class": "pill-sage",
        "title": "Glóbulos Homeopáticos Hahnemannianos",
        "subtitle": "Dinamizaciones Centesimales & Decimales",
        "desc": "Elaboración oficinal bajo estrictas normas de Farmacopea Homeopática. Impregnación de cepas dinamizadas (CH, DH, LM) en glóbulos inertes de sacarosa de máxima pureza para tratamientos unicistas.",
        "actives": "Cepas homeopáticas dinamizadas según prescripción médica",
        "presentation": "Tubos oficinales de glóbulos",
        "slide": None,
        "crop": None,
        "fallback": "img/frasquito.jpg",
        "featured": True
    },
    {
        "id": "gotas-homeopaticas",
        "category": "homeopatia",
        "badge": "Homeopatía Oficinal",
        "badge_class": "pill-sage",
        "title": "Gotas Homeopáticas Sublinguales",
        "subtitle": "Absorción Rápida para Cuadros Agudos y Crónicos",
        "desc": "Vehículo líquido hidroalcohólico dinamizado para rápida absorción por la mucosa sublingual. Preparación de cepas individuales o fórmulas magistrales complejas prescriptas por médicos homeópatas.",
        "actives": "Soluciones dinamizadas Hahnemannianas puras",
        "presentation": "Frasco gotero 30ml / 60ml",
        "slide": None,
        "crop": None,
        "fallback": "img/Alcohol.JPG",
        "featured": True
    },
    {
        "id": "complejos-homeopaticos",
        "category": "homeopatia",
        "badge": "Homeopatía Magistral",
        "badge_class": "pill-sage",
        "title": "Complejos Homeopáticos Estacionales & Rinitis",
        "subtitle": "Sinergia Homeopática sin Efectos Secundarios",
        "desc": "Fórmulas compuestas para cuadros alérgicos estacionales, afecciones bronquiales y trastornos digestivos o jaquecas, sin interferir con otros medicamentos alopáticos ni provocar somnolencia.",
        "actives": "Asociaciones oficinales dinamizadas (Allium cepa, Euphrasia, Sabadilla, etc.)",
        "presentation": "Frasco gotero 30ml / 60ml",
        "slide": None,
        "crop": None,
        "fallback": "img/frasquito.jpg",
        "featured": False
    },

    # ================= TRATAMIENTO DEL DOLOR =================
    {
        "id": "gel-arnica",
        "category": "dolor",
        "badge": "Alivio del Dolor",
        "badge_class": "pill-aqua",
        "title": "Gel Analgésico Árnica & Harpagofito",
        "subtitle": "Contracturas Musculares, Golpes & Artrosis",
        "desc": "Fórmula desinflamante y analgésica tópica de absorción ultrarrápida. Alivia dolores de espalda, cuello, contracturas musculares, esguinces y molestias articulares con efecto refrescante.",
        "actives": "Extracto glicólico de Árnica Montana, Harpagofito, Mentol natural",
        "presentation": "Pote 100g / Pomo 100ml",
        "slide": "Captura de pantalla (115).png",
        "crop": None,
        "fallback": "img/textura1.jpg",
        "featured": True
    },
    {
        "id": "capsulas-antirreumaticas",
        "category": "dolor",
        "badge": "Alivio del Dolor",
        "badge_class": "pill-aqua",
        "title": "Cápsulas Antirreumáticas Magistrales",
        "subtitle": "Patologías Osteoarticulares & Dolor Crónico",
        "desc": "Formulaciones personalizadas antiinflamatorias y analgésicas prescritas para artritis, artrosis degenerativa y afecciones reumáticas crónicas, preservando la movilidad articular.",
        "actives": "Glucosamina, Condroitín, Harpagofito, Cúrcuma según prescripción",
        "presentation": "Frasco x 60 cápsulas magistrales",
        "slide": "Captura de pantalla (116).png",
        "crop": None,
        "fallback": "img/Alcohol.JPG",
        "featured": True
    },
    {
        "id": "aceite-menta-dolor",
        "category": "dolor",
        "badge": "Alivio del Dolor",
        "badge_class": "pill-aqua",
        "title": "Aceite Esencial de Menta Tópico Anti-Cefaleas",
        "subtitle": "Alivio Inmediato de Jaquecas Tensionales",
        "desc": "Aplicación tópica puntual en sienes, frente y nuca. Su potente efecto mentolado produce una vasoconstricción periférica que calma jaquecas por tensión y contracturas cervicales.",
        "actives": "Mentha piperita aceite esencial destilado al vapor 100% puro",
        "presentation": "Roll-on / Frasco gotero 15ml",
        "slide": "Captura de pantalla (68).png",
        "crop": (350, 480, 580, 830),
        "featured": True
    }
]

print(f"Total catalog products configured: {len(CATALOG)}")

# Generate thumbnails
for p in CATALOG:
    s_fn = p.get('slide')
    crop_b = p.get('crop')
    mode = p.get('mode', 'bottom_right')
    fallback = p.get('fallback', 'img/frasquito.jpg')
    out_n = f"{p['id']}.jpg"
    thumb_path = create_thumb(s_fn, out_n, crop_box=crop_b, mode=mode, fallback=fallback)
    p['thumb'] = thumb_path

print("Thumbnails generated successfully.")

# Save master catalog json
with open('catalog_products.json', 'w', encoding='utf-8') as f:
    json.dump(CATALOG, f, ensure_ascii=False, indent=2)

print("catalog_products.json written.")

