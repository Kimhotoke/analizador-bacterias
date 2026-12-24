// Datos de Bacterias 
const enterobacterias = [
    {
        nombre: "Escherichia coli",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+", "-"],
        tsi_h2s: ["-", "+"],
        lia_pico: ["K", "A"],
        lia_fondo: ["K", "A"],
        lia_gas: ["-"],
        lia_h2s: ["-", "+"],
        mov: ["+", "-"],
        ind: ["+"],
        orn: ["+", "-"],
        cit: ["-"],
        ure: ["-"],
        ficha: "Bacteria florar comensal habitual del tracto gastrointestinal humano y animal, es el principal agente causante de infecciones del tracto urinario (ITU), crece facilemente en medios habituales (agar sangre, MacConkey y EMB), en agar MacConkey produce colonias rosadas intensas (lactosa positivo), con precipitado de sales biliares alrededor, en agar EMB muestra un brillo verde metálico característico.",
        morfo: ["bacilo"],
        gram: ["-"],
        onpg: ["+"],
        malonato: ["-"],
        aislamiento: ["mac_rosado", "emb_verde", "xld_amarillo"]
    },
    {
        nombre: "Shigella dysenteriae",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["+", "-"],
        orn: ["-"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo", "cocobacilo"],
        onpg: ["+", "-"],
        malonato: ["-"],
        ficha: "Patógeno estrictamente humano se transmite por vía fecal-oral con una dosis infectante extremadamente baja, causa shigelosis o disentería bacilar severa (diarrea sanguinolenta con moco y pus), debido a la producción de la toxina Shiga (serotipo 1), puede desencadenar síndrome urémico  hemolítico (SUH), en los agares MacConkey y SS, forma colonias incoloras o transparentes (lactosa negativo), sin centro negro no produce H2S, es anaerobio facultativo, oxidasa negativo y catalasa negativo, fermenta glucosa sin producción de gas y no fermenta lactosa.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo"]
    },
    {
        nombre: "Shigella flexneri",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["+", "-"],
        orn: ["-"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        onpg: ["-"],
        malonato: ["-"],
        morfo: ["bacilo", "cocobacilo"],
        ficha: "Anaerobio facultativo, oxidasa negativo, catalasa positivo, fermenta glucosa sin producción de gas y no fermenta lactosa (algunas variantes como el grupo B si fermenta manitol a diferencia de S. dysenteriae), es un patógeno humano transmitido por agua, alimentos contaminados o contacto directo persona a persona, es una de las causas más frecuentes de disentería bacilar endémica en países en desarrollo, provocando invasión de la mucosa colónica, fiebre, dolor abdominal tipo cólico y heces con sangre y leucocitos, en agares como el MacConkey, EMB y XLD produce colonias translúcidas/incoloras (o rojas sin centro negro en XLD), debido a la ausencia de fermentación de lactosa y falta de producción de H2S.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo"]
    },
    {
        nombre: "Shigella sonnei",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["-"],
        orn: ["+"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        onpg: ["+"],
        malonato: ["-"],
        morfo: ["bacilo", "cocobacilo"],
        ficha: "Anaerobio facultativo, catalasa positivo, oxidasa negativo, fermenta glucosa sin gas y presenta fermentación lenta o tardía de lactosa/sacarosa (después de 48 horas), es exclusivamente humano transmisión fecal-oral con dosis infectante muy baja, causa shigelosis leve a moderada en países industrializados, provoca diarrea acuosa inicial que puede progresar a disentería con moco y sangre, en agares como el MacConkey y SS produce colonias incoloras a las 24 horas pueden tornarse ligeramente rosadas a las 48 horas, en agar XLD forma colonias rojas sin centro negro, es la única especie de Shigella con ornitina positiva y beta galactosidasa positiva.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo"]
    },
    {
        nombre: "Shigella boydii",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["+", "-"],
        orn: ["-"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        onpg: ["-", "+"],
        malonato: ["-"],
        morfo: ["bacilo", "cocobacilo"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo, fermenta glucosa sin producción de gas y no fermenta lactosa, su habitat es el tracto gastrointestinal humano, es un agente causal de disentería bacilar (fiebre, cólicos abdominales y heces mucosanguinolentas), es el cerogrupo menos frecuente a nivel global, endémico principalmente en el subcontinente indio. En agares como MacConkey, EMB y SS produce colonias lisas, translúcidas e incoloras (lactosa negativo), sin precipitado negro su identificación definitiva de S. flexneri requiere serotipificación con antisueros específicos (grupo C).",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo"]
    },
    {
        nombre: "Salmonella typhi",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-", "+"],
        lia_pico: ["K"],
        lia_fondo: ["K"],
        lia_gas: ["-"],
        lia_h2s: ["-", "+"],
        mov: ["+"],
        ind: ["-"],
        orn: ["-"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anarobio facultativo, catalasa positiva, oxidasa negativo, fermenta glucosa sin gas y no fermenta lactosa ni sacarosa, reservorio estrictamente humano (portadores crónicos en vesícula biliar), agente etiológico de la fiebre tifoidea (fiebre entérica sistémica prolongada, bacteriemia, hepatoesplenomegalia y riesgo de perforación intestinal, en agares como MacConkey y SS da colonias incoloras (con un diminuto punto negro central en SS/XLD), en agar verde brillante es inhibida o crece pobremente, en agar bismuto sulfito forma colonias con un brillo metálico, a diferencia de otras Salmonellas produce una traza debil de H2S en punta de aguja en la unión pico/fondo del TSI con lisina positiva.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_negro", "xld_negro"]
    },
    {
        nombre: "Salmonella enteritidis",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-", "+"],
        tsi_h2s: ["-", "+"],
        lia_pico: ["K"],
        lia_fondo: ["A", "K"],
        lia_gas: ["-"],
        lia_h2s: ["-", "+"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa generalmente sin fermentar lactosa ni sacarosa, habita principalmente en el tracto intestinal de aves de corral y ganado. Transmitiéndose por consumo de huevos crudos o carne animal mal cocida, donde provoca gastroenteritis aguda autolimitada (diarrea, fiebre y dolor abdominal), o bacteriemia en inmunocomprometidos. En agar MacConkey forma colonias incoloras y en agar XLD o SS desarrolla colonias con centro negro por abundante producción de H2S, sus rasgos clave de identificación incluyen movilidad positiva ornitina positiva y citrato positivo.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_negro", "xld_negro"]
    },
    {
        nombre: "Salmonella choleraesuis",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-", "+"],
        lia_pico: ["K"],
        lia_fondo: ["K"],
        lia_gas: ["-"],
        lia_h2s: ["+"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+", "-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo, fermenta glucosa con producción de gas y es no fermentador de lactosa, su reservorio natural principal es el cerdo, aunque puede infectar humanos causando cuadros altamente invasivos con septicemia, fiebre elevada y lesiones focales (osteomielitis, aneurismas micóticos), frecuentemente sin gastroenteritis previa. Crece en agar MacConkey formando colonias transparentes y en medios con indicadores de sulfuro (XLD/SS), presenta producción variable de H2S, se identifica por ser movil, lisina positiva, ornitina positiva y citrato variable",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "sangre_negro", "xld_rojo", "xld_negro"]
    },
    {
        nombre: "Salmonella paratyphi A",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+", "-"],
        lia_h2s: ["+", "-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con pruducción de gas y carece de capacidad para fermentar lactosa. Es un patógeno estrictamente humano transmitido por agua o alimentos contaminados por vía fecla-oral, causante de la fiebre paratifoidea (una fiebre entérica sistémica clínicamente similar a la fiebre tifoidea, aunque suele ser más leve). En agar MacConkey, EMB y SS produce colonias incoloras sin centro negro, ya que S. paratyphi A típicamente no produce H2S en TSI (a diferencia de paratyphi B y C), su rasgo bioquímico distintivo frente a otras Salmonella es presentar lisina descarboxilasa negativa combinada con movilidad positiva, gas positivo, ornitina positivo.",
        aislamiento: ["mac_incoloro", "emb_incolor", "sangre_incoloro", "xld_rojo"]
    },
    {
        nombre: "Salmonella arizonae",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["+"],
        lia_pico: ["K"],
        lia_fondo: ["K"],
        lia_gas: ["-"],
        lia_h2s: ["+", "-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["+"],
        malonato: ["+"],
        ficha: "Anaerobio facultativo, catalasa positivo, oxidasa negativo, que fermenta glucosa con gas, produce H2S y presenta fermentación tardía o lenta de lactosa (ONPG positiva a diferencia de las demás Salmonella), su reservorio principal son los reptiles (serpientes, tortugas, iguanas y aves), causando gastroenteritis, bacteriemia o infecciones localizadas, (ostemielitis, meningitis), principalmente en niños pequeños o pacientes inmunocompremetido tras contacto con reptiles exóticos. En agar MacConkey suele verse como colonias incoloras a las 24 horas (obteniendo un viraje a rosado tras 48 horas), en agar XLD/SS muestra colonias con centro negro, sus rasgos claves de identificación incluyen movilidad positiva, producción de H2S en TSI, ornitina positiva, citrato positivo y malonato positivo",
        aislamiento: ["mac_incoloro", "mac_rosado", "sangre_negro", "xld_negro"]
    },
    {
        nombre: "Proteus vulgaris",
        tsi_pico: ["A", "K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["+"],
        lia_pico: ["R"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["+", "-"],
        mov: ["+"],
        ind: ["+"],
        orn: ["-"],
        cit: ["+", "-"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positiva y oxidasa negativo, fermenta glucosa con gas y sacarosa (lo que puede dar un pico ácido en TSI), pero no fermenta lactosa. Habita en el tracto gastrointestinal humano y en materia órganica en descomposición, siendo un patógeno oportunista causante de infecciones del tracto urinario (ITU), complicadas, formación de cálculos renales de estruvita (por alcalinización de la orina), e infecciones de heridas. En agar sangre no selectivo presental el característico fenómeno de swarming (crecimiento invasivo en ondas concéntricas), con un olor pútrido distintivo, mientras que en MacConkey forma colonias incoloras. Se identifica por presentar desaminación oxidativa positiva en LIA, ureasa fuertemente positiva rápida, producción de H2S, movilidad positiva, indol positivo y ornitina negativo siendo claves para la diferenciación con P. mirabilis.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_negro", "xld_negro", "sangre_swarming"]
    },
    {
        nombre: "Proteus mirabilis",
        tsi_pico: ["A", "K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["+"],
        lia_pico: ["R"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["+", "-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+", "-"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con gas y no fermenta lactosa (ni sacarosa habitualmente), es parte de la microbiota intestinal normal y representa la segunda causa más frecuente de infecciones del tracto urinario (ITU), adquiridas en la comunidad (después de E. coli), asociándose estrechamente con catéteres urinarios y litiasis renal infecciosa (cálculos de fosfato amóniaco magnésico), en agar sangre exhibe un marcado fenómeno de swarming en oleadas y en aga MacConkey/CLED produce colonias lisas e incoloras, sus rasgos clave de identificación son LIA con desaminación positiva, ureasa rápida positiva, abundante H2S, movilidad positiva y ornitina positiva lo que la distingue directamente de P. vulgaris.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_negro", "xld_negro", "sangre_swarming"]
    },
    {
        nombre: "Morganella morganii",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+", "-"],
        tsi_h2s: ["-"],
        lia_pico: ["K", "R"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["+", "-"],
        ind: ["+"],
        orn: ["+"],
        cit: ["-"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa (con o sin gas), es no fermentador de lactosa ni sacarosa. Habita en el intestino humano y de mamíferos, actuando como patógeno oportunista nosocomial en infecciones urinarias posoperatorios, bacteriemia, sepsis e infecciones de tejidos blandos. Crece en agar sangre formando colonias grisáceas opacas sin fenómeno de swarming (a diferencia del género Proteus), en agar MacConkey se presenta como colonias incoloras, se identifica por presentar desaminación positiva en LIA, ureasa positiva, ausencia de producción de H2S, movilidad positivo e indol positivo.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo", "sangre_gris"]
    },
    {
        nombre: "Providencia rettgeri",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["R"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["+"],
        orn: ["-"],
        cit: ["+"],
        ure: ["+"],
        morfo: ["bacilo"],
        gram: ["-"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa sin producción de gas y es no fermentador de lactosa, habita en el suelo, aguas residuales y el tracto gastrointestinal humano, actuando como patógeno oportunista en infecciones del tracto urinario (ITU), asociadas a catéteres, bacteriemia e infecciones de heridas en pacientes hospitalizados. En agar MacConkey, EMB y SS forma colonias incoloras sin centro negro, en XLD se observa como colonias grisáceas opacas sin fenómeno de swarming. su diagnóstico clave es la ureasa positivo ya que a diferencia de otras especies de Providencia (que suelen ser ureasa negativas), y de Morganella morganii (que es citrato negativo y ornitina positivo).",
        aislamiento: ["mac_incoloro", "emb_incoloro", "xld_rojo", "sangre_gris"]
    },
    {
        nombre: "Providencia alcalifaciens",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["R"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["+"],
        orn: ["-"],
        cit: ["+"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa (generalmente con gas), y no fermenta lactosa ni sacarosa, se encuentra en el intestino humano y en ambiente contaminados, asociándose clínicamente con cuadros de gastroenteritis invasiva y con menor frecuencia infecciones urinarias. En agar MacConkey, EMB y SS produce colonias lisas e incoloras, en agar XLD forma colonias rojas translúcidas sin centro negro, y en agar sangre desarrolla colonias grisáceas sin swarming, se caracteriza por presentar desaminación del medio.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo", "sangre_gris"]
    },
    {
        nombre: "Providencia stuartii",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["R"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["+"],
        orn: ["-"],
        cit: ["+"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo, que fermenta glucosa sin producción de gas y no fermenta lactosa (puede fermental sacarosa lentamente en algunas cepas), es un patógeno nosocomial de gran relevancia clínica, fuertemente asociado a infecciones urinarias persistentes en pacientes con sondas vesicales permanentes (debido a su capacidad de adherencia y formación de biopelículas), así como a neumonía asociada a ventilador y septicemia, destacando por sus rasgos claves son la diseminación de LIA.",
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo", "sangre_gris"]
    },
    {
        nombre: "Klebsiella aerogenes",
        tsi_pico: ["A", "K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+", "-"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["+"],
        malonato: ["+"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta rápidamente glucosa, lactosa y sacarosa con abundante producción de gas, habita en el tracto gastrointestinal humano, agua, suelo y vegetación, comportandose como un patógeno oportunista intrahospitalario causante de infecciones urinarias, bacteriemia, neumonía nosocomial e infecciones de heridas quirúrgicas. En agar MacConkey forma colonias rosadas grandes y húmedas (a menudo algo mucoides, aunque menos viscosas que K. pneumoniae), en agar XLD forma colonias amarillas y en agar sangre da colonias grisáceas convexas",
        aislamiento: ["mac_rosado", "xld_amarillo", "sangre_gris"]
    },
    {
        nombre: "Enterobacter cloacae",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+", "-"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["-"],
        malonato: ["-", "+"],
        aislamiento: ["mac_rosado", "xld_amarillo", "sangre_gris"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta rápidamente glucosa, lactosa y sacarosa con producción de gas, habita en el tracto gastrointestinal humano, agua suelo y vegetación, comportándose como un importante patógeno oportunista nosocomial en infecciones del tracto urinario, bacteriemia, neomonía asociada a ventilador, infecciones de heridas quirúrgicas y endocarditis, destacando por poseer betalactamasa cromosómicas inducibles (AmpC), en agar MacConkey forma colonias rosadas grandes, húmedas y ligeramente mucoides, en EMB produce colonias rosadas/púrpuras con centro oscuro (sin brillo verde metálico), en XLD da colonias amarillas y en agar sangre desarrolla colonias grisáceas convexas."

    },
    {
        nombre: "Pantoea agglomerans",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+", "-"],
        lia_h2s: ["-"],
        mov: ["-", "+"],
        ind: ["-", "+"],
        orn: ["-"],
        cit: ["+", "-"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_incoloro", "mac_rosado", "xld_amarillo", "sangre_gris", "mac_amarillo"],
        onpg: ["+"],
        malonato: ["+", "-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa y sacarosa, presentando fermentación variable o lenta de lactosa (muchas cepas son lactosa negativas a las 24 h). Su hábitat natural incluye plantas, flores, semillas, suelo y agua, siendo un patógeno oportunista humano asociado clásicamente a artritis séptica u osteomielitis tras heridas penetrantes con espinas vegetales, así como a bacteriemias nosocomiales por soluciones intravenosas o nutrición parenteral contaminadas. En medios nutritivos o agar sangre muchas cepas producen un pigmento amarillo no difusible característico; en agar MacConkey pueden verse colonias incoloras o rosadas pálidas (según la cepa), y en XLD suelen dar colonias amarillas."
    }, 
    {
        nombre: "Cronobacter sakazabii",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["+", "-"],
        orn: ["+"],
        cit: ["-"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["+"],
        malonato: ["+", "-"],
        aislamiento: ["mac_rosado", "xld_amarillo", "sangre_gris"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa, lactosa y sacarosa con producción de gas. Se encuentra ampliamente distribuido en el ambiente, alimentos secos y especialmente en fórmulas lácteas infantiles en polvo (gracias a su alta resistencia a la desecación), provocando meningitis neonatal fulminante, enterocolitis necrosante y sepsis en recién nacidos prematuros o inmunocomprometidos, con alta tasa de mortalidad. En agar sangre y agar tripticasa soya produce colonias con un pigmento amarillo intenso característico (especialmente a 25 °C); en MacConkey forma colonias rosadas mucoides y en XLD da colonias amarillas."
    },
    {
        nombre: "Pluralibacter gergoviae",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["+"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["+"],
        malonato: ["+"],
        aislamiento: ["mac_rosado", "xld_amarillo", "sangre_gris"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa, lactosa y sacarosa con gas. Habita en el agua, suelo, tracto digestivo y productos cosméticos o soluciones hospitalarias (donde puede contaminar preparados por su tolerancia a ciertos conservantes como los parabenos), causando infecciones oportunistas nosocomiales como infecciones del tracto urinario, bacteriemia e infecciones respiratorias. En agar MacConkey produce colonias rosadas húmedas, en XLD colonias amarillas y en agar sangre colonias grisáceas lisas no hemolíticas."
    },
    {
        nombre: "Hafnia alvei",
        tsi_pico: ["K", "A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+", "-"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_incoloro", "emb_incoloro", "sangre_incoloro", "xld_rojo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["-", "+"],
        ficha: " Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con gas y no fermenta lactosa ni sacarosa (puede dar fermentación tardía de lactosa/ONPG positivo en algunas cepas). Habita en el tracto gastrointestinal humano y animal, así como en alimentos, suelo y agua, actuando como patógeno oportunista nosocomial en infecciones del tracto urinario, bacteriemia, neumonía, abscesos e infecciones de heridas en pacientes inmunocomprometidos. En agar MacConkey, EMB y SS produce colonias incoloras sin centro negro; en XLD forma colonias rojas translúcidas sin H2S, y en agar sangre da colonias grisáceas húmedas no hemolíticas."
    },
    {
        nombre: "Citrobacter Freundii",
        tsi_pico: ["K", "A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["+", "-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+"],
        lia_h2s: ["+", "-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_incoloro", "mac_rosado", "sangre_negro", "xld_negro", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["-", "+"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con gas, produciendo abundante H2S y presentando fermentación lenta o variable de lactosa (muchas cepas son lactosa negativas a las 24 h pero positivas tras 48 h). Se encuentra en el suelo, agua, alimentos y flora intestinal humana, siendo un patógeno oportunista causante de infecciones urinarias, bacteriemia, sepsis, infecciones respiratorias y meningitis neonatal, con resistencia inducible mediada por betalactamasas AmpC. En agar MacConkey suele verse como colonias incoloras a las 24 h o rosadas a las 48 h; en SS y XLD forma colonias con centro negro (o amarillas con centro negro en XLD si fermenta lactosa/sacarosa), lo que a menudo obliga a diferenciarla de Salmonella."
    },
    {
        nombre: "Citrobacter koseri",
        tsi_pico: ["K", "A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+", "-"],
        lia_h2s: ["+", "-"],
        mov: ["+"],
        ind: ["+"],
        orn: ["+"],
        cit: ["+"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_incoloro", "mac_rosado", "sangre_incoloro", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["+"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con producción de gas y presenta fermentación variable o tardía de lactosa. Habita en el ambiente y en el tracto gastrointestinal humano, destacando clínicamente por su marcado tropismo por el sistema nervioso central en neonatos, donde provoca meningitis neonatal grave complicada con abscesos cerebrales necrosantes, además de infecciones urinarias y bacteriemia en adultos. En agar MacConkey forma colonias incoloras o rosadas pálidas (según la velocidad de fermentación de lactosa), en XLD da colonias amarillas sin centro negro y en agar sangre crece como colonias grisáceas lisas. Sus rasgos bioquímicos distintivos frente a C. freundii son ausencia de producción de H2S."

    },
    {
        nombre: "Citrobacter amalonaticus",
        tsi_pico: ["K", "A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["+", "-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["cocobacilo", "bacilo"],
        aislamiento: ["mac_incoloro", "mac_rosado", "sangre_incoloro", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con gas y presenta fermentación lenta o variable de lactosa (y no fermenta malonato, a diferencia de C. koseri). Se aísla de aguas residuales, suelo, alimentos y heces humanas, comportándose como patógeno oportunista en infecciones del tracto urinario, infecciones de heridas, bacteriemia e infecciones intraabdominales. En agar MacConkey produce colonias incoloras a las 24 h (pudiendo tornarse rosadas tras incubación prolongada), en XLD forma colonias amarillas sin centro negro y en agar sangre da colonias grisáceas opacas."

    }, 
    {
        nombre: "Yersenia enterocolitica",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+", "-"],
        cit: ["-"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["cocobacilo", "bacilo"],
        aislamiento: ["mac_incoloro", "sangre_incoloro", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa y sacarosa sin gas (TSI A/A sin gas) y es no fermentador de lactosa. Su reservorio principal incluye animales domésticos y silvestres (especialmente cerdos), transmitiéndose por consumo de carne de cerdo mal cocida, leche no pasteurizada o agua contaminada; causa enterocolitis aguda, ileítis terminal y adenitis mesentérica (cuadro que simula una apendicitis aguda, pseudoapendicitis), así como secuelas inmunológicas como artritis reactiva y eritema nudoso. En agar MacConkey forma colonias puntiformes muy pequeñas e incoloras a las 24-48 h; en agar CIN (Cefsulodina-Irgasan-Novobiocina) desarrolla las clásicas colonias en ojo de buey (centro rojo intenso con borde translúcido)",
    },
    {
        nombre: "Yersenia pseudotuberculosis",
        tsi_pico: ["K", "A"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["-"],
        orn: ["-"],
        cit: ["-"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["cocobacilo", "bacilo"],
        aislamiento: ["mac_incoloro", "sangre_incoloro", "xld_rojo", "sangre_gris"],
        onpg: ["+", "-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa sin producción de gas y es no fermentador de lactosa ni sacarosa (por lo que en TSI suele dar K/A). Su reservorio principal incluye roedores, aves silvestres y animales domésticos, transmitiéndose por vía fecal-oral a través de agua o alimentos contaminados, causando adenitis mesentérica aguda (que clínicamente simula una apendicitis), enterocolitis y ocasionalmente septicemia en pacientes con sobrecarga de hierro o inmunocomprometidos. En agar MacConkey y SS produce colonias puntiformes incoloras a las 24-48 h; en agar CIN forma colonias pequeñas con centro rojo (ojo de buey), y en agar sangre crece como colonias grisáceas puntiformes no hemolíticas. Sus rasgos clave de identificación frente a Y. enterocolitica incluyen ornitina descarboxilasa negativa, ureasa positiva y movilidad dependiente a la temperatura 22-25 °C e inmóvil a 35-37 °C."
    },
    {
        nombre: "Yersenia pestis",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["-"],
        orn: ["-"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["cocobacilo"],
        aislamiento: ["mac_incoloro", "sangre_gris"],
        onpg: ["+", "-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa sin producción de gas y no fermenta lactosa ni sacarosa (TSI K/A), con crecimiento óptimo más lento (28 °C) que el resto de las enterobacterias. Es el agente etiológico de la peste (bubónica, septicémica y neumónica), una zoonosis transmitida principalmente por la picadura de pulgas infectadas (Xenopsylla cheopis) desde roedores silvestres o por aerosoles respiratorios en la forma neumónica. Crece lentamente en agar sangre (48 h) formando colonias muy pequeñas, grisáceas, opacas y no hemolíticas con aspecto irregular (de huevo fritovo martillado a las 48-72 h), y en MacConkey da colonias puntiformes incoloras. Se identifica por ser bioquímicamente muy poco reactiva."
    },
    {
        nombre: "Klebsiella pheumoniae",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+", "-"],
        tsi_h2s: ["-"],
        lia_pico: ["K", "A"],
        lia_fondo: ["A"],
        lia_gas: ["-", "+"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["-"],
        orn: ["-"],
        cit: ["+"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_rosado", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["+"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta rápidamente glucosa, lactosa y sacarosa con abundante producción de gas (TSI A/A con gas). Forma parte de la microbiota gastrointestinal y respiratoria superior humana y está presente en el ambiente, siendo un patógeno oportunista de gran impacto nosocomial causante de neumonía lobar necrosante (esputo en jalea de grosella), infecciones del tracto urinario, bacteriemia, abscesos hepáticos piógenos (cepas hipervirulentas) e infecciones asociadas a dispositivos médicos, con frecuente adquisición de BLEE y carbapenemasas (KPC). En agar MacConkey produce colonias grandes, rosadas intensas, elevadas, brillantes y muy mucoides o filantes (por su cápsula); en EMB forma colonias rosadas/púrpuras mucoides con centro oscuro (sin brillo verde metálico), y en XLD da colonias amarillas mucoides."
    },
    {
        nombre: "Klebsiella ozanae",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K", "A"],
        lia_fondo: ["A"],
        lia_gas: ["+", "-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["-"],
        orn: ["-"],
        cit: ["+", "-"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["bacilo"],
        onpg: ["+", "-"],
        malonato: ["-"],
        aislamiento: ["mac_rosado", "mac_incoloro", "xld_amarillo", "sangre_gris"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa (generalmente con gas) y presenta fermentación lenta o variable de lactosa. Coloniza la mucosa nasal y faríngea humana, asociándose clínicamente con la ocena (rinitis atrófica crónica primaria caracterizada por secreción nasal fétida y costras), además de infecciones oportunistas del tracto respiratorio inferior, infecciones urinarias y bacteriemia en pacientes debilitados. En agar MacConkey forma colonias mucoides que pueden verse incoloras o rosadas pálidas (según la cepa y el tiempo de incubación), y en agar sangre desarrolla colonias grisáceas muy mucoides y húmedas. Se diferencia de K. pneumoniae subsp. pneumoniae por presentar reacciones metabólicas más débiles o variables: estrictamente inmóvil."
    },
    {
        nombre: "Klebsiella rhinoscleromatis",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["-"],
        orn: ["-"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_incoloro", "mac_rosado", "xld_amarillo", "sangre_gris"],
        onpg: ["-"],
        malonato: ["+"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa sin producción de gas y presenta fermentación negativa o muy tardía de lactosa. Es un patógeno humano específico que habita en las vías respiratorias superiores y es el agente causal del rinoescleroma, una enfermedad granulomatosa crónica, progresiva y destructiva de la nariz, nasofaringe y tracto respiratorio superior endémica en regiones tropicales y subtropicales (incluida Centroamérica). En agar MacConkey produce colonias mucoides inicialmente incoloras (pudiendo tornarse rosadas tras incubación prolongada) y en agar sangre forma colonias grisáceas muy viscosas y translúcidas. Sus rasgos bioquímicos distintivos frente a otras Klebsiella son ausencia de producción de gas en glucosa (TSI)."
    },
    {
        nombre: "Klebsiella oxytoca",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A"],
        lia_gas: ["+"],
        lia_h2s: ["-"],
        mov: ["-"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["+"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_rosado", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["+"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta rápidamente glucosa, lactosa y sacarosa con producción de gas (TSI A/A con gas). Habita en el tracto gastrointestinal humano y en el ambiente (agua y suelo), comportándose como patógeno oportunista nosocomial en infecciones del tracto urinario, bacteriemia, neumonía y colitis hemorrágica asociada a antibióticos (mediada por la citotoxina tilivallina, principalmente tras tratamiento con penicilinas). En agar MacConkey produce colonias rosadas grandes, elevadas y muy mucoides; en EMB da colonias rosadas/púrpuras con centro oscuro (sin brillo verde metálico), y en XLD forma colonias amarillas mucoides. Su rasgo bioquímico diagnóstico clave frente a K. pneumoniae es ser indol positivo acompañado de movilidad negativa y lisina positiva (LIA)."
    },
    {
        nombre: "Edwardsiella sp.",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["+"],
        lia_pico: ["K"],
        lia_fondo: ["A", "K"],
        lia_gas: ["+"],
        lia_h2s: ["+"],
        mov: ["+"],
        ind: ["+"],
        orn: ["+"],
        cit: ["-"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_rosado", "emb_incoloro", "sangre_negro", "xld_negro", "sangre_gris"],
        onpg: ["-"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con gas y no fermenta lactosa ni sacarosa (TSI K/A con gas y abundante H2S. Su hábitat principal son los ambientes acuáticos y animales de sangre fría (peces, anfibios y reptiles), transmitiéndose a humanos por ingesta de pescado/mariscos crudos o contaminación de heridas con agua dulce o salobre; causa gastroenteritis aguda, infecciones graves de tejidos blandos (celulitis, mionecrosis tras traumatismos acuáticos) y septicemia en pacientes con hepatopatía crónica o sobrecarga de hierro. En agar MacConkey y EMB forma colonias pequeñas e incoloras; en SS y XLD produce colonias con centro negro intenso por marcada producción de H2S. Sus rasgos clave de identificación (que la diferencian de Salmonella) incluyen indol positivo, citrato negativo."

    },
    {
        nombre: "Serratia marcescens",
        tsi_pico: ["K"],
        tsi_fondo: ["A"],
        tsi_gas: ["+", "-"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A", "K"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["+"],
        ind: ["-"],
        orn: ["+"],
        cit: ["+"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_incoloro", "mac_rosado", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa (con o sin escaso gas) y sacarosa, pero es no fermentador de lactosa (aunque posee beta-galactosidasa/ONPG positiva). Habita en el suelo, agua, superficies húmedas y ambientes hospitalarios (soluciones, nebulizadores, catéteres), actuando como un importante patógeno oportunista nosocomial causante de infecciones urinarias, neumonía asociada a ventilador, bacteriemia, queratitis (asociada a lentes de contacto) y endocarditis, con elevada resistencia intrínseca y adquirida a antibióticos. En agar nutritivo, MacConkey o Sabouraud a temperatura ambiente (25-30 °C) muchas cepas producen un pigmento rojo no difusible característico (prodigiosina); en MacConkey a 37 °C suele verse como colonias incoloras o rosadas tardías (por fermentación lenta de lactosa o pigmentación). Sus rasgos bioquímicos distintivos son DNasa positiva, lipasa y gelatinasa positivas, lisina positiva."
    },
    {
        nombre: "Serratia Liquefaciens",
        tsi_pico: ["K", "A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A", "K"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["+", "-"],
        ind: ["-"],
        orn:  ["+"],
        cit: ["+"],
        ure: ["-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_incoloro", "mac_rosado", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa con gas y sacarosa, presentando fermentación negativa o muy tardía de lactosa (ONPG positiva). Se encuentra ampliamente distribuida en el suelo, agua, plantas, alimentos refrigerados (capaz de crecer a bajas temperaturas, 4-10 °C) y tracto digestivo, causando ocasionalmente infecciones oportunistas nosocomiales como bacteriemia por transfusión sanguínea contaminada, infecciones urinarias e infecciones de heridas. A diferencia de S. marcescens, no produce pigmento rojo; en agar MacConkey forma colonias incoloras a las 24 h (pudiendo tornarse rosadas tras 48 h), y en agar sangre crece como colonias grisáceas lisas y húmedas. Se identifica por combinar DNasa positiva, lisina positiva (LIA),"
    },
    {
        nombre: "Serratia rubidaea",
        tsi_pico: ["A"],
        tsi_fondo: ["A"],
        tsi_gas: ["+"],
        tsi_h2s: ["-"],
        lia_pico: ["K"],
        lia_fondo: ["A", "K"],
        lia_gas: ["-"],
        lia_h2s: ["-"],
        mov: ["+", "-"],
        ind: ["-"],
        orn: ["-"],
        cit: ["+"],
        ure: ["+", "-"],
        gram: ["-"],
        morfo: ["bacilo"],
        aislamiento: ["mac_rosado", "xld_amarillo", "sangre_gris"],
        onpg: ["+"],
        malonato: ["+", "-"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta rápidamente glucosa, lactosa y sacarosa (TSI A/A), a diferencia de S. marcescens que es lactosa negativa. Habita principalmente en el suelo, cocos, vegetales y agua, comportándose en raras ocasiones como patógeno oportunista humano en pacientes inmunocomprometidos (bacteriemia, infecciones respiratorias o urinarias). Produce frecuentemente el pigmento rojo prodigiosina en medios de cultivo; en agar MacConkey forma colonias rosadas o rojizas intensas (tanto por fermentación rápida de lactosa como por su pigmento), y en XLD da colonias amarillas. Sus rasgos clave de identificación frente a otras especies de Serratia son ornitina descarboxilasa negativa, fermentación rápida de lactosa, lisina variable o positiva y DNasa positiva"
    },

    // Gram Positivas
    {
        nombre: "Staphylococcus aureus",
        gram: ["+"],
        morfo: ["cocoenracimo"],
        catalasa: ["+"],
        coagulasa: ["+"],
        hemolisis: ["B", "Y"],
        manitol: ["+"],
        aislamiento: ["manitol_amarillo"],
        bacitracina: ["R"],
        camp: ["-"],
        novobiocina: ["S"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa y manitol (en anaerobiosis y aerobiosis) y tolera altas concentraciones de sal (NaCl 7.5 – 10%). Coloniza habitualmente la mucosa nasal anterior, faringe y piel humana; es un patógeno de gran relevancia clínica causante de infecciones supurativas de piel y tejidos blandos (forúnculos, impétigo, celulitis, abscesos), osteomielitis, artritis séptica, neumonía necrosante, endocarditis, bacteriemia y cuadros mediados por toxinas (intoxicación alimentaria por enterotoxinas, síndrome de piel escaldada y síndrome de choque tóxico), destacando las cepas resistentes a meticilina (SARM/MRSA). En agar sangre forma colonias redondas, lisas, convexas, cremosas y frecuentemente con pigmento amarillo dorado rodeadas de un halo claro de beta-hemólisis; en agar Manitol Salado crece abundantemente y vira el medio de rojo a amarillo por fermentación del manitol."
    },
    {
        nombre: "Staphylococcus epidermidis",
        gram: ["+"],
        morfo: ["cocoenracimo"],
        catalasa: ["+"],
        coagulasa: ["-"],
        hemolisis: ["Y"],
        manitol: ["-"],
        aislamiento: ["manitol_rojo"],
        bacitracina: ["R"],
        camp: ["-"],
        novobiocina: ["S"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo que fermenta glucosa pero no fermenta manitol. Forma parte predominante de la microbiota normal de la piel y mucosas humanas, comportándose como un patógeno oportunista nosocomial asociado principalmente a infecciones de dispositivos médicos implantables (catéteres intravasculares, prótesis articulares, válvulas cardíacas protésicas y derivaciones de LCR) gracias a su notable capacidad para producir biopelículas (slime o polisacárido extracelular). En agar sangre produce colonias pequeñas a medianas, blanco-porcelana, opacas y no hemolíticas (gamma-hemólisis); en agar Manitol Salado crece bien pero mantiene el medio rojo/rosado al no fermentar manitol. Se identifica por ser catalasa positiva."
    },
    {
        nombre: "Staphylococcus saprophyticus",
        gram: ["+"],
        morfo: ["cocoenracimo"],
        catalasa: ["+"],
        hemolisis: ["Y"],
        coagulasa: ["-"],
        manitol: ["+", "-"],
        aislamiento: ["manitol_amarillo", "manitol_rojo"],
        bacitracina: ["R"],
        camp: ["-"],
        novobiocina: ["R"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo con fermentación variable de manitol y capacidad de hidrolizar urea. Habita en la piel y la mucosa genitourinaria/perineal, siendo la segunda causa más frecuente de infecciones del tracto urinario (ITU) no complicadas (cistitis aguda) en mujeres jóvenes sexualmente activas, después de E. coli. En agar sangre forma colonias lisas, brillantes, ligeramente convexas, blancas o levemente amarillentas y gamma-hemolíticas (sin hemólisis); en agar Manitol Salado crece sin inhibición produciendo colonias que pueden verse amarillas o rosadas según la cepa. Sus rasgos clave de identificación son catalasa positiva (+), coagulasa negativa, ureasa positiva y resistencia intrínseca a novobiocina (halo < 16 mm), prueba que la diferencia de S. epidermidis."
    },
    {
        nombre: "Streptococo pyogenes (grupo A)",
        gram: ["+"],   
        morfo: ["estreptococo"],
        catalasa: ["-"],
        hemolisis: ["B"],
        coagulasa: ["-"],
        manitol: ["-"],
        aislamiento: ["manitol_sincreci"],
        bacitracina: ["S"],
        camp: ["-"],
        novobiocina: ["R"],
        ficha: "Anaerobio facultativo (aerotolerante), catalasa negativo y oxidasa negativo; exige medios enriquecidos con sangre o suero para su crecimiento. Coloniza transitoriamente la faringe y piel humana, siendo un patógeno humano estricto responsable de faringoamigdalitis aguda, escarlatina, impétigo, erisipela, celulitis, fascitis necrosante (bacteria carnívora), síndrome de choque tóxico estreptocócico y secuelas postinfecciosas no supurativas como fiebre reumática aguda y glomerulonefritis postestreptocócica. En agar sangre produce colonias puntiformes grisáceas rodeadas de un amplio y nítido halo transparente de beta-hemólisis (causada por estreptolisinas O y S), mientras que en agar MacConkey y Manitol Salado no crece. Sus rasgos clave de identificación son catalasa negativa, beta-hemólisis, sensibilidad a bacitracina (0.04 U) y prueba de PYR positiva."
    },
    {
        nombre: "Streptococo agalactiae (grupo B)",
        gram: ["+"],
        morfo: ["estreptococo"],
        catalasa: ["-"],
        hemolisis: ["B", "Y"],
        coagulasa: ["-"],
        manitol: ["-"],
        aislamiento: ["manitol_sincreci"],
        bacitracina: ["R"],
        camp: ["+"],
        novobiocina: ["R"],
        ficha: "Anaerobio facultativo, catalasa negativo y oxidasa negativo. Forma parte de la microbiota normal del tracto gastrointestinal y vaginal/genitourinario en un porcentaje importante de mujeres sanas, representando la principal causa de sepsis neonatal precoz, neumonía y meningitis en recién nacidos (adquirida durante el paso por el canal del parto), además de causar infecciones urinarias, corioamnionitis y bacteriemia en gestantes, adultos mayores o diabéticos. En agar sangre forma colonias grisáceas mucoides algo más grandes que S. pyogenes con una zona estrecha y tenue de beta-hemólisis (algunas cepas son no hemolíticas/gamma). Sus rasgos clave de identificación incluyen catalasa negativa, prueba de CAMP positiva (zona de hemólisis sinérgica en forma de punta de flecha con S. aureus), hidrólisis de hipurato positiva, resistencia a bacitracina y PYR negativa."
    },
    {
        nombre: "Streptococo pneumoniae",
        gram: ["+"],
        morfo: ["diplococo"],
        catalasa: ["-"],
        hemolisis: ["a"],
        coagulasa: ["-"],
        manitol: ["-"],
        aislamiento: ["manitol_sincreci"],
        bacitracina: ["R"],
        camp: ["-"],
        novobiocina: ["R"],
        ficha: "Anaerobio facultativo, catalasa negativo y oxidasa negativo con crecimiento favorecido en atmósfera con 5% de CO2. Coloniza la nasofaringe humana y constituye la principal causa bacteriana de neumonía adquirida en la comunidad, otitis media aguda, sinusitis y meningitis bacteriana aguda en adultos y niños (tras la introducción de vacunas contra H. influenzae tipo b). En agar sangre forma colonias redondas, húmedas, mucoides (en cepas muy encapsuladas) y con umbilicación central al envejecer (por autólisis), rodeadas de un halo verdoso característico de alfa-hemólisis. Sus rasgos clave de identificación frente a los estreptococos del grupo viridans son catalasa negativa, alfa-hemólisis, sensibilidad a optoquina (halo de inhibición 14 mm con disco de 6 mm) y solubilidad en bilis positiva."
    },
    {
        nombre: "Streptococo grupo viridans",
        gram: ["+"],
        morfo: ["estreptococo"],
        catalasa: ["-"],
        hemolisis: ["a", "Y"],
        coagulasa: ["-"],
        manitol: ["-"],
        aislamiento: ["manitol_sincreci"],
        bacitracina: ["R"],
        camp: ["-"],
        novobiocina: ["R"],
        ficha: "Grupo heterogéneo de estreptococos anaerobios facultativos, catalasa negativos y oxidasa negativos que no poseen antígenos específicos de grupo de Lancefield. Son residentes habituales de la cavidad oral (placa dental, mucosa bucal), tracto respiratorio superior y tracto gastrointestinal; aunque tienen baja virulencia en individuos sanos, son los principales agentes causales de endocarditis bacteriana subaguda sobre válvulas cardíacas previamente dañadas (tras procedimientos dentales), caries dental (S. mutans) y abscesos profundos o bacteriemia en pacientes neutropénicos (S. anginosus). En agar sangre producen colonias puntiformes grisáceas con halo verdoso de alfa-hemólisis o sin hemólisis (gamma-hemólisis). Sus rasgos clave de identificación son catalasa negativa, alfa o gamma-hemólisis, resistencia a optoquina y solubilidad en bilis negativa, lo que los distingue directamente de S. pneumoniae."
    },
    {
        nombre: "Enterococcus faecalis",
        gram: ["+"],
        morfo: ["diplococo", "estreptococo"],
        catalasa: ["-"],
        hemolisis: ["Y", "a"],
        coagulasa: ["-"],
        manitol: ["+"],
        aislamiento: ["manitol_amarillo"],
        bacitracina: ["R"],
        camp: ["-"],
        novobiocina: ["R"],
        ficha: " Anaerobio facultativo, catalasa negativo (aunque algunas cepas pueden dar una reacción débil de pseudocatalasa en agar sangre) y oxidasa negativo; fermenta glucosa y manitol, tolera condiciones extremas como NaCL 6.5%, temperaturas de 10 a 45 °C  y sales biliares al 40%. Habita como comensal en el tracto gastrointestinal y genitourinario humano, actuando como un importante patógeno oportunista nosocomial causante de infecciones del tracto urinario (ITU), bacteriemia, endocarditis bacteriana subaguda, infecciones intraabdominales y de heridas quirúrgicas. En agar sangre produce colonias grisáceas de tamaño mediano, lisas, húmedas y generalmente no hemolíticas (gamma-hemólisis) o con discreta alfa-hemólisis; en agar Bilis Esculina ennegrece el medio y en agar Manitol Salado crece y vira a amarillo. Sus rasgos clave de identificación son catalasa negativa, bilis esculina positiva, crecimiento en NaCl 6.5%, prueba de PYR positiva (+) y sensibilidad a vancomicina en cepas silvestres (aunque existen cepas resistentes, VRE)."
    },
    {
        nombre: "Enterococcus faecium", 
        gram: ["+"],
        morfo: ["diplococo", "estreptococo"],
        catalasa: ["-"],
        hemolisis: ["Y", "a"],
        coagulasa: ["-"],
        manitol: ["+"],
        aislamiento: ["manitol_amarillo"],
        bacitracina: ["R"],
        camp: ["-"],
        novobiocina: ["R"],
        ficha: "Anaerobio facultativo, catalasa negativo y oxidasa negativo que fermenta glucosa, manitol y arabinosa (pero no sorbitol, a diferencia de E. faecalis), resistiendo altas concentraciones de sal NaCl 6.5% y sales biliares. Forma parte de la microbiota intestinal humana y animal, destacando clínicamente como un patógeno intrahospitalario de difícil manejo terapéutico por su frecuente resistencia intrínseca y adquirida a betalactámicos (ampicilina), aminoglucósidos y glucopéptidos (vancomicina, siendo la especie predominante de Enterococcus resistentes a vancomicina o ERV/VRE), causando bacteriemia en pacientes críticos, infecciones urinarias asociadas a sondas y endocarditis. En agar sangre forma colonias grisáceas lisas y opacas, habitualmente gamma-hemolíticas o con leve alfa-hemólisis; en agar Bilis Esculina produce un precipitado negro intenso. Se identifica por ser catalasa negativa, bilis esculina positiva, crecimiento en NaCl 6.5%, PYR positiva y fermentación positiva de L-arabinosa."
    },
    {
        nombre: "Listeria monocytogenes",
        gram: ["+"],
        morfo: ["bacilo"],
        catalasa: ["+"],
        hemolisis: ["B"],
        coagulasa: ["-"],
        manitol: ["-"],
        aislamiento: ["manitol_sincreci"],
        bacitracina: ["R"],
        camp: ["+"],
        novobiocina: ["S"],
        ficha: "Anaerobio facultativo, catalasa positivo y oxidasa negativo capaz de crecer en un amplio rango de temperaturas 1 °C a 45 °C, incluyendo temperaturas de refrigeración a 4 °C y en medios con alta concentración de sal NaCl hasta 10. Se encuentra ampliamente distribuido en el suelo, vegetación, agua y tracto intestinal de animales, transmitiéndose por consumo de alimentos contaminados listos para comer (quesos blandos no pasteurizados, embutidos, lácteos y vegetales); es un patógeno intracelular facultativo que causa listeriosis, manifestándose como gastroenteritis febril en personas sanas o como sepsis, meningitis, meningoencefalitis y aborto espontáneo/infección neonatal en embarazadas, neonatos, adultos mayores e inmunocomprometidos. En agar sangre forma colonias pequeñas, grisáceas, translúcidas y rodeadas de una zona estrecha de beta-hemólisis (que puede confundirse visualmente con Streptococcus agalactiae). Sus rasgos clave de identificación son catalasa positiva, movilidad característica en sombrilla a 22-25 °C (mov: +, inmóvil o débil a 37°C, bilis esculina positiva, prueba de CAMP positiva, hemólisis en bloque rectangular con S. aureus) e hidrólisis de hipurato positiva."
    }
]


// Logica

// Cambio de tabla

function cambiarTabla() {
    let tipoGram = document.getElementById("tincion_gram").value;

    // Filas de Gram Negativas
    let fila_tsi = document.getElementById("fila_tsi");
    let fila_lia = document.getElementById("fila_lia");
    let fila_mio = document.getElementById("fila_mio");
    let fila_citrato = document.getElementById("fila_citrato");
    let fila_ureasa = document.getElementById("fila_ureasa");
    let fila_onpg = document.getElementById("fila_onpg");
    let fila_malonato = document.getElementById("fila_malonato");

    // Filas de Gram Positivas
    let fila_catalasa = document.getElementById("fila_catalasa");
    let fila_coagulasa = document.getElementById("fila_coagulasa");
    let fila_hemolisis = document.getElementById("fila_hemolisis");
    let fila_manitol_salado = document.getElementById("fila_manitol_salado");
    let fila_bacitracina = document.getElementById("fila_bacitracina");
    let fila_camp = document.getElementById("fila_camp");
    let fila_novobiocina = document.getElementById("fila_novobiocina");

    // Selectores de Morfología (buscados por ID, no como propiedad)
    let select_morfo_neg = document.getElementById("gram_negativas");
    let select_morfo_pos = document.getElementById("gram_positiva");

    if (tipoGram === "-") {
        // Mostrar Negativas
        fila_tsi.style.display = "";
        fila_lia.style.display = "";
        fila_mio.style.display = "";
        fila_citrato.style.display = "";
        fila_ureasa.style.display = "";
        select_morfo_neg.style.display = "";
        fila_aislamiento.style.display = "";
        fila_onpg.style.display = "";
        fila_malonato.style.display = "";

        // Ocultar Positivas
        select_morfo_pos.style.display = "none";
        fila_catalasa.style.display = "none";
        fila_coagulasa.style.display = "none";
        fila_hemolisis.style.display = "none";
        fila_manitol_salado.style.display = "none";
        fila_bacitracina.style.display = "none";
        fila_camp.style.display = "none";
        fila_novobiocina.style.display = "none";
    } 
    else if (tipoGram === "+") {
        // Ocultar Negativas
        fila_tsi.style.display = "none";
        fila_lia.style.display = "none";
        fila_mio.style.display = "none";
        fila_citrato.style.display = "none";
        fila_ureasa.style.display = "none";
        select_morfo_neg.style.display = "none";
        fila_onpg.style.display = "none";
        fila_malonato.style.display = "none";

        // Mostrar Positivas
        select_morfo_pos.style.display = ""; 
        fila_catalasa.style.display = "";
        fila_coagulasa.style.display = "";
        fila_hemolisis.style.display = "";
        fila_manitol_salado.style.display = "";
        fila_bacitracina.style.display = "";
        fila_novobiocina.style.display = "";
        fila_camp.style.display = "";
        fila_aislamiento.style.display = "";
    } 
    else {
        fila_tsi.style.display = "none";
        fila_lia.style.display = "none";
        fila_mio.style.display = "none";
        fila_citrato.style.display = "none";
        fila_ureasa.style.display = "none";
        fila_catalasa.style.display = "none";
        fila_coagulasa.style.display = "none";
        fila_hemolisis.style.display = "none";
        fila_manitol_salado.style.display = "none";
        fila_onpg.style.display = "none";
        fila_malonato.style.display = "none";
        select_morfo_neg.style.display = "none";
        select_morfo_pos.style.display = "none";
        fila_bacitracina.style.display = "none";
        fila_camp.style.display = "none";
        fila_manitol_salado.style.display = "none";
        fila_bacitracina.style.display = "none";
        fila_camp.style.display = "none";
        fila_aislamiento.style.display = "none";
        fila_novobiocina.style.display = "none";

    }
}

// Analizador

function analizarBacteria() {
    let tincion_gram = document.querySelector('select[name="tincion_gram"]').value;
    let divResultado = document.getElementById("resultado");

    if (tincion_gram === "") {
        divResultado.innerHTML = "Primero seleccione la Tinción de Gram.";
        divResultado.style.color = "orange";
        return;
    }

    let bacteriasEncontradas = [];

    if (tincion_gram === "-") {
        let tsi_pico = document.querySelector('select[name="tsi_pico"]').value;
        let tsi_fondo = document.querySelector('select[name="tsi_fondo"]').value;
        let tsi_gas = document.querySelector('select[name="tsi_gas"]').value;
        let tsi_h2s = document.querySelector('select[name="tsi_h2s"]').value;
        let lia_pico = document.querySelector('select[name="lia_pico"]').value;
        let lia_fondo = document.querySelector('select[name="lia_fondo"]').value;
        let lia_gas = document.querySelector('select[name="lia_gas"]').value;
        let lia_h2s = document.querySelector('select[name="lia_h2s"]').value;
        let mio_movilidad = document.querySelector('select[name="mio_movilidad"]').value;
        let mio_indol = document.querySelector('select[name="mio_indol"]').value;
        let mio_ornitina = document.querySelector('select[name="mio_ornitina"]').value;
        let citrato_medio = document.querySelector('select[name="citrato_medio"]').value;
        let ureasa_medio = document.querySelector('select[name="ureasa_medio"]').value;
        let morfo_neg = document.getElementById("gram_negativas").value;
        let aislamiento = document.getElementById("aislamiento").value;
        let onpg = document.getElementById("onpg").value;
        let malonato = document.getElementById("malonato").value;


        if (tsi_pico === "" || tsi_fondo === "" || tsi_gas === "" || tsi_h2s === "" || lia_pico === "" || lia_fondo === "" || lia_gas === "" || lia_h2s === "" || mio_movilidad === "" || mio_indol === "" || mio_ornitina === "" || citrato_medio === "" || ureasa_medio === "") {
            divResultado.innerHTML = "Faltan datos de las pruebas para Gram Negativo.";
            divResultado.style.color = "orange";
            return;
        }

        // Sistema de puntaje 
        for (let i = 0; i < enterobacterias.length; i++) {
            let b = enterobacterias[i];
           if (!b.gram || b.gram.includes("-")) {
            let puntaje = 0;
            let totalPruebas = 17;

            // pruebas no realizadas
            if (morfo_neg === "") totalPruebas--;
            if (aislamiento === "") totalPruebas--;
            if (onpg === "") totalPruebas--;
            if (malonato === "") totalPruebas--;

            if (b.aislamiento && b.aislamiento.includes(aislamiento)) puntaje++;
            if (b.tsi_pico.includes(tsi_pico)) puntaje++;
            if (b.tsi_fondo.includes(tsi_fondo)) puntaje++;
            if (b.tsi_gas.includes(tsi_gas)) puntaje++;
            if (b.tsi_h2s.includes(tsi_h2s)) puntaje++;
            if (b.lia_pico.includes(lia_pico)) puntaje++;
            if (b.lia_fondo.includes(lia_fondo)) puntaje++;
            if (b.lia_gas.includes(lia_gas)) puntaje++;
            if (b.lia_h2s.includes(lia_h2s)) puntaje++;
            if (b.mov.includes(mio_movilidad)) puntaje++;
            if (b.ind.includes(mio_indol)) puntaje++;
            if (b.orn.includes(mio_ornitina)) puntaje++;
            if (b.cit.includes(citrato_medio)) puntaje++;
            if (b.ure.includes(ureasa_medio)) puntaje++;
            if (b.morfo && b.morfo.includes(morfo_neg)) puntaje++;
            if (b.onpg && b.onpg.includes(onpg)) puntaje++;
            if (b.malonato && b.malonato.includes(malonato)) puntaje++;
            
            let porcentaje = (puntaje / totalPruebas) * 100;

            if (porcentaje >= 80) {
                b.porcentajeCoincidencia = Math.round(porcentaje);
                bacteriasEncontradas.push(b);
            }
           }
        }

        bacteriasEncontradas.sort((a, b) => b.porcentajeCoincidencia - a.porcentajeCoincidencia);
    } 
    else if (tincion_gram === "+") {
        let catalasa = document.querySelector('select[name="catalasa"]').value;
        let coagulasa = document.querySelector('select[name="coagulasa"]').value;
        let hemolisis = document.querySelector('select[name="hemolisis"]').value;
        let manitol = document.querySelector('select[name="manitol_salado"]').value;
        let morfo_pos = document.getElementById("gram_positiva").value;
        let aislamiento = document.getElementById("aislamiento").value;
        let bacitracina = document.getElementById("bacitracina").value;
        let camp = document.getElementById("camp").value;
        let novobiocina = document.getElementById("novobiocina").value;

        if (catalasa === "" || coagulasa === "" || hemolisis === "" || manitol === "" || morfo_pos === "") {
            divResultado.innerHTML = "Faltan datos de las pruebas para Gram Positivo.";
            divResultado.style.color = "orange";
            return;
        }

        for (let i = 0; i < enterobacterias.length; i++) {
            let b = enterobacterias[i];

            if (b.gram && b.gram.includes("+")) {
                let puntaje = 0;
                let totalPruebas = 9;

                // pruebas no realiadas
                if (aislamiento === "") totalPruebas--;
                if (bacitracina === "") totalPruebas --;
                if (camp === "") totalPruebas--;
                if (novobiocina === "") totalPruebas--;

                if (b.morfo && b.morfo.includes(morfo_pos)) puntaje++;
                if (b.catalasa && b.catalasa.includes(catalasa)) puntaje++;
                if (b.coagulasa && b.coagulasa.includes(coagulasa)) puntaje++;
                if (b.hemolisis && b.hemolisis.includes(hemolisis)) puntaje++;
                if (b.manitol && b.manitol.includes(manitol)) puntaje++;
                if (b.aislamiento && b.aislamiento.includes(aislamiento)) puntaje++;
                if (b.bacitracina && b.bacitracina.includes(bacitracina)) puntaje++;
                if (b.camp && b.camp.includes(camp)) puntaje++;
                if (b.novobiocina && b.novobiocina.includes(novobiocina)) puntaje++;

                let porcentaje = (puntaje / totalPruebas) * 100;

                if (porcentaje >= 80) {
                    b.porcentajeCoincidencia = Math.round(porcentaje);
                    bacteriasEncontradas.push(b);
                }
            }
        }

        bacteriasEncontradas.sort((a, b) => b.porcentajeCoincidencia - a.porcentajeCoincidencia);
    }

    if (bacteriasEncontradas.length === 0) {
        divResultado.innerHTML = "No se encontró ninguna coincidencia con los datos ingresados.";
        divResultado.style.color = "red";
    }
    else {
        divResultado.style.color = "blue";
        divResultado.innerHTML = `<h3>Resultado del análisis (Sospechas):</h3>`;

        if (bacteriasEncontradas.length > 1 && bacteriasEncontradas[0].porcentajeCoincidencia === bacteriasEncontradas[1].porcentajeCoincidencia) {

            divResultado.innerHTML += `
            <div style="background-color: #fff3cd; color: #856404; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <b> Coincidencias parecidas:</b><br>
            <b>Múltiples bacterias coinciden con el mismo porcentaje. El sistema no puede diferenciarlas con los datos actuales, se recomienda realizar pruebas adicionales como: bacitracina, CAMP o Novobiocina para gram positivos, para gram negativos realizar todas la pruebas sin falta alguna como: ONPG, malonato y serotipificación para un diagnóstico definitivo.
            </div>`
        }

        for (let j = 0; j < bacteriasEncontradas.length; j++) {
            let b = bacteriasEncontradas[j];
            let ficha = b.ficha || "Ficha técnica en construcción...";

            divResultado.innerHTML += `
            <div style="margin-bottom: 15px; border-bottom: 1px solid #ccc; padding-bottom: 10px;"> 
            <b>${b.nombre}</b> <span style="color: green;">${b.porcentajeCoincidencia} % de coincidencia</span><br>
            <span style="font-style: normal; font-size: 0.95em; color: #555; text-align: justify;">${ficha}</span>
            </div>`;
        }
    }
}

// Salida
