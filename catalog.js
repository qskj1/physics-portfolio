const projects = [
  {
    "id": "LaserLab",
    "release": "LaserLab-Astra",
    "src": "apps/LaserLab-Astra.html",
    "name": "LaserLab",
    "featured": true,
    "field": "optics",
    "summary": [
      "Replay lunar laser timings and test a range model against an observation left out of the fit.",
      "استعرض أزمنة رحلة الليزر إلى القمر واختبر نموذج المسافة برصد استبعدته من الملاءمة."
    ],
    "note": [
      "The sightline stays fixed for each session. Atmospheric delay and relativistic corrections are omitted.",
      "يثبت اتجاه الرصد طوال الجلسة ويهمل النموذج التأخير الجوي والتصحيحات النسبية."
    ],
    "skills": [
      [
        "Laser ranging",
        "Time of flight",
        "Model testing"
      ],
      [
        "قياس المدى بالليزر",
        "زمن الرحلة",
        "اختبار النماذج"
      ]
    ]
  },
  {
    "id": "PetroPhys",
    "release": "PetroPhys-Astra",
    "src": "apps/PetroPhys-Astra.html",
    "name": "PetroPhys",
    "featured": true,
    "field": "energy",
    "summary": [
      "Match density logs to core porosity measurements in a Kansas well and inspect the largest gap.",
      "قارن المسامية المحسوبة من سجل الكثافة بقياسات اللباب في بئر بولاية كانساس وافحص أكبر فرق."
    ],
    "note": [
      "Each core is paired to the nearest log depth. Grain and fluid densities are assumptions.",
      "تُطابق كل عينة مع أقرب عمق في السجل. يعتمد التقدير على قيم مفترضة لكثافتي الحبيبات والمائع."
    ],
    "skills": [
      [
        "Well logs",
        "Core analysis",
        "Porosity estimation"
      ],
      [
        "سجلات الآبار",
        "تحليل اللباب",
        "تقدير المسامية"
      ]
    ]
  },
  {
    "id": "HydroLab",
    "release": "HydroLab-Astra",
    "src": "apps/HydroLab-Astra.html",
    "name": "HydroLab",
    "featured": true,
    "field": "energy",
    "summary": [
      "Track solar power, unused energy and hydrogen output across six Saudi sites.",
      "تتبّع الطاقة الشمسية وفائضها وإنتاج الهيدروجين في ستة مواقع سعودية."
    ],
    "note": [
      "The electrolyzer uses a fixed energy per kilogram. Storage and startup losses are excluded.",
      "يفترض النموذج استهلاكًا ثابتًا للطاقة لكل كيلوغرام ويستبعد التخزين وفواقد بدء التشغيل."
    ],
    "skills": [
      [
        "PV modeling",
        "Electrolysis",
        "Mass balance"
      ],
      [
        "نمذجة الخلايا الشمسية",
        "التحليل الكهربائي",
        "موازنة الكتلة"
      ]
    ]
  },
  {
    "id": "SensorLab",
    "release": "SensorLab-Astra",
    "src": "apps/SensorLab-Astra.html",
    "name": "SensorLab",
    "featured": true,
    "field": "data",
    "summary": [
      "Follow a signal from its waveform to the sampled spectrum and track a false peak.",
      "تتبّع الإشارة من شكل الموجة إلى طيف العينات واكتشف سبب ظهور قمة زائفة."
    ],
    "note": [
      "The simulated converter tests sampling behavior. The rotor audio has no calibrated voltage scale.",
      "يختبر المحوّل الافتراضي أثر أخذ العينات. مقياس الجهد لتسجيل المروحية غير معاير."
    ],
    "skills": [
      [
        "FFT analysis",
        "Signal sampling",
        "Digital conversion"
      ],
      [
        "تحليل فورييه",
        "أخذ العينات",
        "التحويل الرقمي"
      ]
    ]
  },
  {
    "id": "MaterialsLab",
    "release": "MaterialsLab-Astra",
    "src": "apps/MaterialsLab-Astra.html",
    "name": "MaterialsLab",
    "featured": true,
    "field": "materials",
    "summary": [
      "Use silicon diffraction peaks to separate a lattice change from an angular offset.",
      "استخدم قمم حيود السيليكون لتمييز تغيّر الشبكة البلورية عن انزياح الصفر الزاوي."
    ],
    "note": [
      "The offset is injected into simulated angles. Peak widths and heights are illustrative.",
      "أُضيف الانزياح إلى زوايا محاكاة. ارتفاعات القمم وعروضها توضيحية."
    ],
    "skills": [
      [
        "X-ray diffraction",
        "Lattice parameters",
        "Least squares"
      ],
      [
        "حيود الأشعة السينية",
        "ثوابت الشبكة",
        "المربعات الصغرى"
      ]
    ]
  },
  {
    "id": "CryoLab",
    "release": "CryoLab-Astra",
    "src": "apps/CryoLab-Astra.html",
    "name": "CryoLab",
    "featured": true,
    "field": "materials",
    "summary": [
      "Fit one or two transitions to measured resistance in a superconducting nanowire detector.",
      "اختبر نموذجَي انتقال واحد وانتقالين على قياسات مقاومة كاشف بسلك نانوي فائق التوصيل."
    ],
    "note": [
      "The experiment measures total resistance. The wire and inductor curves depend on the fit.",
      "القياسات تخص المقاومة الكلية. يعتمد منحنى كل من السلك والمحث على نموذج الملاءمة."
    ],
    "skills": [
      [
        "Curve fitting",
        "Superconductivity",
        "Residual analysis"
      ],
      [
        "ملاءمة المنحنيات",
        "الموصلية الفائقة",
        "تحليل البواقي"
      ]
    ]
  },
  {
    "id": "RadSafe",
    "release": "RadSafe-Astra",
    "src": "apps/RadSafe-Astra.html",
    "name": "RadSafe",
    "featured": true,
    "field": "medical",
    "summary": [
      "Subtract the background from a gamma peak and simulate how count time changes rate uncertainty.",
      "اطرح الخلفية من قمة في طيف غاما وحاكِ أثر زمن العدّ في ارتياب المعدل."
    ],
    "note": [
      "Repeat trials use simulated Poisson counts. A curved background can bias the net estimate.",
      "تعتمد التجارب المتكررة على محاكاة بواسون. قد يؤدي انحناء الخلفية إلى انحياز في تقدير صافي العدّ."
    ],
    "skills": [
      [
        "Gamma spectra",
        "Poisson statistics",
        "Background subtraction"
      ],
      [
        "أطياف غاما",
        "إحصاء بواسون",
        "طرح الخلفية"
      ]
    ]
  },
  {
    "id": "ClimateLab",
    "release": "ClimateLab-Astra",
    "src": "apps/ClimateLab-Astra.html",
    "name": "ClimateLab",
    "featured": true,
    "field": "earth",
    "summary": [
      "Compare hot hours in six Saudi cities and trace monthly temperatures against a 30-year baseline.",
      "قارن ساعات الحر في ست مدن سعودية ودرجات الحرارة الشهرية بمتوسطات ثلاثين عامًا."
    ],
    "note": [
      "ERA5 gives grid estimates that may differ from local stations. One year cannot establish a trend.",
      "قد تختلف تقديرات شبكة ERA5 عن قياسات المحطات المحلية. لا تكفي سنة لإثبات اتجاه مناخي."
    ],
    "skills": [
      [
        "ERA5 reanalysis",
        "Heat thresholds",
        "Climate normals"
      ],
      [
        "إعادة تحليل ERA5",
        "عتبات الحرارة",
        "المعدلات المناخية"
      ]
    ]
  },
  {
    "id": "CoolTech",
    "release": "CoolTech-Astra",
    "src": "apps/CoolTech-Astra.html",
    "name": "CoolTech",
    "featured": false,
    "field": "energy",
    "summary": [
      "Compare cooling electricity and hours above target as you change insulation and shade.",
      "غيّر العزل والتظليل وقارن استهلاك التبريد بعدد الساعات التي تتجاوز فيها حرارة الغرفة الحد المطلوب."
    ],
    "note": [
      "The model treats the room as one zone and omits humidity loads. Airflow is illustrative.",
      "يعامل النموذج الغرفة كمنطقة حرارية واحدة ويهمل حمل الرطوبة. حركة الهواء توضيحية."
    ],
    "skills": [
      [
        "Heat balance",
        "Cooling loads",
        "Energy modeling"
      ],
      [
        "التوازن الحراري",
        "أحمال التبريد",
        "نمذجة الطاقة"
      ]
    ]
  },
  {
    "id": "Madar",
    "release": "Madar-Astra",
    "src": "apps/Madar/Madar-Astra.html",
    "name": "Madar",
    "featured": false,
    "field": "earth",
    "summary": [
      "Change a planet’s starting speed and compare its two-body orbit with JPL Horizons.",
      "غيّر سرعة الكوكب الابتدائية وقارن مداره في نموذج الجسمين ببيانات JPL Horizons."
    ],
    "note": [
      "The model omits other bodies’ gravity. Horizons supplies computed reference positions.",
      "يهمل النموذج جاذبية الأجرام الأخرى. يوفر نظام Horizons مواضع مرجعية محسوبة."
    ],
    "skills": [
      [
        "Orbital mechanics",
        "RK4 integration",
        "Vector analysis"
      ],
      [
        "ميكانيكا المدارات",
        "تكامل رونغ كوتا",
        "تحليل المتجهات"
      ]
    ]
  },
  {
    "id": "MotionLab",
    "release": "MotionLab-V2",
    "src": "apps/MotionLab-V2.html",
    "name": "MotionLab",
    "featured": false,
    "field": "data",
    "summary": [
      "Compare two sets of marks on a pendulum video and measure the period from repeated crossings.",
      "قارن مجموعتين من العلامات على تسجيل لبندول واستخرج الزمن الدوري من أزمنة العبور."
    ],
    "note": [
      "Agreement between marks measures consistency. The gravity estimate also depends on the assumed length and the small-angle approximation.",
      "يقيس اتفاق العلامات اتساق القراءات. ويعتمد تقدير تسارع الجاذبية أيضًا على الطول المفترض وتقريب الزوايا الصغيرة."
    ],
    "skills": [
      [
        "Video tracking",
        "Time interpolation",
        "Pendulum dynamics"
      ],
      [
        "التتبّع بالفيديو",
        "الاستيفاء الزمني",
        "ديناميكا البندول"
      ]
    ]
  },
  {
    "id": "Spectra",
    "release": "Spectra-V2",
    "src": "apps/Spectra-V2.html",
    "name": "Spectra",
    "featured": false,
    "field": "optics",
    "summary": [
      "Pass a measured solar spectrum through a tunable filter and estimate the current in a photodiode.",
      "مرّر طيفًا شمسيًا مقاسًا عبر مرشّح قابل للضبط وقدّر التيار الناتج في ثنائي ضوئي."
    ],
    "note": [
      "The spectrum comes from NASA’s SORCE mission. The detector model assumes constant quantum efficiency and omits noise and dark current.",
      "الطيف من قياسات بعثة SORCE التابعة لناسا. يفترض نموذج الكاشف كفاءة كمّية ثابتة ويهمل الضجيج وتيار الظلام."
    ],
    "skills": [
      [
        "Spectral integration",
        "Optical filtering",
        "Photodiode modeling"
      ],
      [
        "التكامل الطيفي",
        "الترشيح البصري",
        "نمذجة الثنائيات الضوئية"
      ]
    ]
  },
  {
    "id": "Seismo",
    "release": "Seismo-V2",
    "src": "apps/Seismo-V2.html",
    "name": "Seismo",
    "featured": false,
    "field": "earth",
    "summary": [
      "Test a seismic velocity model against P and S wave arrivals at three Ridgecrest stations.",
      "اختبر نموذجًا لسرعات الموجات الزلزالية باستخدام أزمنة وصول موجات زلزال ريدجكرست إلى ثلاث محطات."
    ],
    "note": [
      "The model assumes straight paths through a uniform crust. Arrival time differences alone cannot determine both wave speeds independently.",
      "يفترض النموذج مسارات مستقيمة في قشرة متجانسة. ولا تكفي فروق أزمنة الوصول لتحديد سرعة كل موجة على حدة."
    ],
    "skills": [
      [
        "Seismic wave analysis",
        "Travel time modeling",
        "Residual analysis"
      ],
      [
        "تحليل الموجات الزلزالية",
        "نمذجة أزمنة الانتقال",
        "تحليل البواقي"
      ]
    ]
  },
  {
    "id": "AcoustiLab",
    "release": "AcoustiLab-V2",
    "src": "apps/AcoustiLab-V2.html",
    "name": "AcoustiLab",
    "featured": false,
    "field": "optics",
    "summary": [
      "Track the partials of a piano note and compare the spectra of three field recordings.",
      "تتبّع الترددات الجزئية لنغمة بيانو وقارن أطياف ثلاثة تسجيلات ميدانية."
    ],
    "note": [
      "The lab estimates peaks in short time windows. Weak peaks are harder to identify, and normalized clips cannot establish absolute sound pressure.",
      "يقدّر المختبر مواضع القمم ضمن فترات قصيرة. يصعب تمييز القمم الضعيفة، ويمنع توحيد مستويات التسجيلات استنتاج ضغط الصوت المطلق."
    ],
    "skills": [
      [
        "Fourier analysis",
        "Peak estimation",
        "Spectral power"
      ],
      [
        "تحليل فورييه",
        "تقدير مواقع القمم",
        "القدرة الطيفية"
      ]
    ]
  },
  {
    "id": "WaveLab",
    "release": "WaveLab-V2",
    "src": "apps/WaveLab-V2.html",
    "name": "WaveLab",
    "featured": false,
    "field": "optics",
    "summary": [
      "See how rough the Red Sea got in a year of buoy readings, then trace waves across the seabed off the Farasan Islands.",
      "اعرف إلى أي ارتفاع وصلت أمواج البحر الأحمر في قراءات عوّامة خلال سنة، ثم تتبّع مسارات الأمواج قبالة جزر فرسان."
    ],
    "note": [
      "The ray model omits currents and tides. It stops at 4 m depth to avoid unresolved shallows, so the endpoint cannot locate breaking waves.",
      "يهمل نموذج الأشعة التيارات والمدّ والجزر. ويتوقّف عند عمق 4 أمتار لقصور دقة الخريطة في المياه الضحلة، فلا يحدّد موضع تكسّر الموج."
    ],
    "skills": [
      [
        "Wave refraction",
        "Bathymetric mapping",
        "Buoy data analysis"
      ],
      [
        "انكسار الأمواج",
        "خرائط الأعماق",
        "تحليل بيانات العوامات"
      ]
    ]
  },
  {
    "id": "SpaceLab",
    "release": "SpaceLab-V2",
    "src": "apps/SpaceLab-V2.html",
    "name": "SpaceLab",
    "featured": false,
    "field": "earth",
    "summary": [
      "Follow a satellite through Earth’s shadow and compare solar generation with energy use per orbit.",
      "تتبّع قمرًا اصطناعيًا عبر ظلّ الأرض وقارن الطاقة التي تولّدها ألواحه باستهلاكه خلال دورة مدارية."
    ],
    "note": [
      "The model assumes a circular orbit, Sun-facing panels and lossless storage. It does not size a flight battery.",
      "يفترض النموذج مدارًا دائريًا وألواحًا تواجه الشمس وتخزينًا بلا فواقد. ولا يحدّد سعة بطارية صالحة للاستخدام الفضائي."
    ],
    "skills": [
      [
        "Orbit modeling",
        "Eclipse geometry",
        "Energy budgeting"
      ],
      [
        "نمذجة المدارات",
        "هندسة الظل المداري",
        "حساب ميزانية الطاقة"
      ]
    ]
  },
  {
    "id": "DataPhys",
    "release": "DataPhys-Astra",
    "src": "apps/DataPhys-Astra.html",
    "name": "DataPhys",
    "featured": false,
    "field": "data",
    "summary": [
      "Omit one of 36 NIST readings and see how a shared offset limits the precision of a calibration.",
      "استبعد قراءة من 36 وشاهد كيف تحد إزاحة مشتركة من دقة المعايرة."
    ],
    "note": [
      "NIST supplies the pairs. The offset and repeated measurements are hypothetical.",
      "الأزواج من المعهد الأمريكي للمعايير والتقنية، أما الإزاحة والتكرارات فافتراضية."
    ],
    "skills": [
      [
        "Regression diagnostics",
        "Shared uncertainty",
        "Calibration"
      ],
      [
        "تشخيص الانحدار",
        "الارتياب المشترك",
        "المعايرة"
      ]
    ],
    "passLanguage": true
  },
  {
    "id": "AstroSky",
    "release": "AstroSky-V2",
    "src": "apps/AstroSky-V2.html",
    "name": "AstroSky",
    "featured": false,
    "field": "earth",
    "summary": [
      "See what is in the sky above AlUla tonight, then model an exoplanet crossing its star.",
      "شاهد ما يظهر في سماء العلا الليلة، ثم حاكِ عبور كوكب خارج المجموعة الشمسية أمام نجمه."
    ],
    "note": [
      "The transit model uses a circular orbit and a uniformly bright star. It omits limb darkening and observational noise.",
      "يفترض نموذج العبور مدارًا دائريًا وقرصًا نجميًا متجانس السطوع، ويهمل تعتيم الحواف وضوضاء الرصد."
    ],
    "skills": [
      [
        "Transit geometry",
        "Light curves",
        "Radial velocity"
      ],
      [
        "هندسة العبور",
        "منحنيات الضوء",
        "السرعة الشعاعية"
      ]
    ]
  },
  {
    "id": "ThermoScan",
    "release": "ThermoScan-Astra",
    "src": "apps/ThermoScan-Astra.html",
    "name": "ThermoScan",
    "featured": false,
    "field": "energy",
    "summary": [
      "Follow heat leaving a slab and compare four grids with the exact cell averages.",
      "تتبّع الحرارة الخارجة من لوح وقارن أربع شبكات بالمتوسط النظري لكل خلية."
    ],
    "note": [
      "A prescribed surface temperature and an insulated back face define this idealized model.",
      "يفترض النموذج درجة حرارة ثابتة لسطح اللوح وعزلًا لوجهه الخلفي."
    ],
    "skills": [
      [
        "Heat diffusion",
        "Energy balance",
        "Mesh refinement"
      ],
      [
        "الانتشار الحراري",
        "اتزان الطاقة",
        "تنقيح الشبكة"
      ]
    ],
    "passLanguage": true
  },
  {
    "id": "Genesis",
    "release": "Genesis-Astra-2",
    "src": "apps/Genesis-Astra.html",
    "name": "Genesis",
    "featured": false,
    "field": "earth",
    "summary": [
      "Compare simulated lunar orbits with JPL Horizons and change the integration time step.",
      "قارن محاكاة مدار القمر ببيانات آفاق مختبر الدفع النفاث وغيّر خطوة التكامل."
    ],
    "note": [
      "A calculated ephemeris provides the reference for the orbit comparison.",
      "تستخدم المقارنة جدولًا فلكيًا محسوبًا مرجعًا للمدار."
    ],
    "skills": [
      [
        "Orbital dynamics",
        "Numerical integration",
        "Error analysis"
      ],
      [
        "ديناميكا المدارات",
        "التكامل العددي",
        "تحليل الأخطاء"
      ]
    ]
  },
  {
    "id": "Project-Infinity",
    "release": "Project-Infinity-Astra-2",
    "src": "apps/Project-Infinity-Astra.html",
    "name": "Project Infinity",
    "featured": false,
    "field": "earth",
    "summary": [
      "Compare planetary sizes using mean and equatorial diameters in the scale atlas.",
      "قارن أحجام الكواكب باستخدام القطر المتوسط والقطر الاستوائي في أطلس المقاييس."
    ],
    "note": [
      "The choice of diameter affects the comparison for flattened planets.",
      "يتأثر تقدير أحجام الكواكب المفلطحة باختيار القطر."
    ],
    "skills": [
      [
        "Scale modeling",
        "Planetary geometry",
        "Data comparison"
      ],
      [
        "نمذجة المقاييس",
        "هندسة الكواكب",
        "مقارنة البيانات"
      ]
    ]
  },
  {
    "id": "DesalLab",
    "release": "DesalLab-V2",
    "src": "apps/DesalLab-V2.html",
    "name": "DesalLab",
    "featured": false,
    "field": "energy",
    "summary": [
      "See which Saudi coast yields more fresh water at the same pressure, then compare the model with Jeddah plant data.",
      "اعرف أي ساحل سعودي ينتج مياهًا عذبة أكثر عند الضغط نفسه، ثم قارن النموذج ببيانات منشورة لمحطة جدة."
    ],
    "note": [
      "The Jeddah comparison covers the first pass. The model assumes a 2 bar pressure drop, while the published value is 5.7 bar.",
      "تقتصر مقارنة جدة على التمريرة الأولى. يفترض النموذج هبوطًا في الضغط بمقدار بارين، وتبلغ القيمة المنشورة 5.7 بار."
    ],
    "skills": [
      [
        "Mass balances",
        "Membrane transport",
        "Energy recovery"
      ],
      [
        "موازنة الكتلة",
        "النقل عبر الأغشية",
        "استرداد الطاقة"
      ]
    ]
  },
  {
    "id": "SemiFab",
    "release": "SemiFab-V3",
    "src": "apps/SemiFab-V3.html",
    "name": "SemiFab",
    "featured": false,
    "field": "materials",
    "summary": [
      "Change transistor geometry to explore how the gate controls the silicon channel.",
      "غيّر هندسة الترانزستور لدراسة تحكّم البوابة في قناة السيليكون."
    ],
    "note": [
      "The model illustrates device physics. Fabrication results depend on the process.",
      "يوضّح النموذج فيزياء الجهاز وتتأثر نتائج التصنيع بالعملية المتّبعة."
    ],
    "skills": [
      [
        "Device physics",
        "Lithography",
        "Screening"
      ],
      [
        "فيزياء الأجهزة",
        "الطباعة الضوئية",
        "الفحص"
      ]
    ]
  },
  {
    "id": "FluidLab",
    "release": "FluidLab-Astra",
    "src": "apps/FluidLab-Astra.html",
    "name": "FluidLab",
    "featured": false,
    "field": "energy",
    "summary": [
      "Measure vortex shedding from simulated flow at two grid spacings and compare with a cylinder correlation.",
      "قس تردد انفصال الدوامات من محاكاة على شبكتين وقارنه بعلاقة تجريبية للأسطوانة."
    ],
    "note": [
      "Direct probe traces and the compressed replay can differ. The simulation domain is finite.",
      "قد تختلف إشارة المجس عن العرض المضغوط. مجال المحاكاة محدود."
    ],
    "skills": [
      [
        "Fluid mechanics",
        "Wake analysis",
        "Mass balance"
      ],
      [
        "ميكانيكا الموائع",
        "تحليل الجريان خلف الأجسام",
        "اتزان الكتلة"
      ]
    ]
  },
  {
    "id": "Miqyas",
    "release": "Miqyas-V2",
    "src": "apps/Miqyas-V2.html",
    "name": "Miqyas",
    "featured": false,
    "field": "data",
    "summary": [
      "Find out how sure one reading is, then use mercury lines to check a simulated detector’s calibration.",
      "اعرف إلى أي حد تثق بقراءة واحدة، ثم استخدم خطوط طيف الزئبق للتحقق من معايرة كاشف محاكى."
    ],
    "note": [
      "The mercury wavelengths come from NIST. Detector readings are simulated and the uncertainty calculation assumes independent inputs.",
      "مصدر الأطوال الموجية للزئبق هو NIST. تحاكي التجربة قراءات الكاشف وتفترض استقلال المدخلات عند حساب الارتياب."
    ],
    "skills": [
      [
        "Repeatability",
        "Two-point calibration",
        "Uncertainty budgets"
      ],
      [
        "التكرارية",
        "المعايرة بنقطتين",
        "ميزانيات الارتياب"
      ]
    ]
  },
  {
    "id": "OptiBench",
    "release": "OptiBench-V2",
    "src": "apps/OptiBench-V2.html",
    "name": "OptiBench",
    "featured": false,
    "field": "optics",
    "summary": [
      "Move a lens to bring laser light to a point, then use a grating to separate two yellow sodium lines.",
      "حرّك عدسة لتجمع ضوء الليزر في نقطة، ثم استخدم محزوز الحيود لفصل خطّي الصوديوم الأصفرين."
    ],
    "note": [
      "The grating model assumes uniform illumination and two equally bright lines. It ignores the intrinsic width of each line.",
      "يفترض النموذج إضاءة منتظمة لمحزوز الحيود وخطّين متساويين في الشدة، ويهمل العرض الذاتي لكل خط."
    ],
    "skills": [
      [
        "Diffraction gratings",
        "Spectral resolution",
        "Ray tracing"
      ],
      [
        "محزوزات الحيود",
        "الاستبانة الطيفية",
        "تتبّع الأشعة"
      ]
    ]
  },
  {
    "id": "MedPhys",
    "release": "MedPhys-Astra",
    "src": "apps/MedPhys-Astra.html",
    "name": "MedPhys",
    "featured": false,
    "field": "medical",
    "summary": [
      "Keep 64 MRI rows in each mask, compare the whole-image error and inspect pixel (191, 43) to see which reconstruction comes closer there.",
      "ثبّت عدد الصفوف عند 64 لكل قناع، ثم قارن الخطأ الإجمالي وافحص البكسل (191، 43) لتعرف أي الصورتين أدق عنده."
    ],
    "note": [
      "The simulation uses a noiseless, stationary phantom with zero phase and one uniform coil, so it cannot predict clinical image quality.",
      "تفترض المحاكاة نموذجًا ساكنًا بطور صفري وملف استقبال واحدًا منتظمًا دون ضوضاء، لذلك لا تتنبأ بجودة الصور السريرية."
    ],
    "skills": [
      [
        "MRI sampling",
        "Fourier reconstruction",
        "Error analysis"
      ],
      [
        "أخذ العينات",
        "تحويل فورييه",
        "تحليل الخطأ"
      ]
    ],
    "passLanguage": true
  },
  {
    "id": "QualityScope",
    "release": "QualityScope-Astra",
    "src": "apps/QualityScope-Astra.html",
    "name": "QualityScope",
    "featured": false,
    "field": "data",
    "summary": [
      "Freeze a baseline of NIST calibration readings and see which signals disappear when limits are refitted.",
      "ثبّت مرجعًا لقراءات المعايرة وافحص الإشارات التي تختفي عند إعادة حساب الحدود."
    ],
    "note": [
      "The historical control chart flags changes that require investigation to identify their cause.",
      "ترصد خريطة الضبط تغيرات تاريخية تتطلب دراسة لتحديد أسبابها."
    ],
    "skills": [
      [
        "Process control",
        "Calibration",
        "Baseline selection"
      ],
      [
        "ضبط العمليات",
        "المعايرة",
        "اختيار المرجع"
      ]
    ]
  },
  {
    "id": "ElectroLab",
    "release": "ElectroLab-Astra",
    "src": "apps/ElectroLab-Astra.html",
    "name": "ElectroLab",
    "featured": false,
    "field": "energy",
    "summary": [
      "Inspect an RC circuit at startup and test 625 component combinations against a voltage target.",
      "افحص دائرة مقاومات ومكثفات عند بدء التشغيل واختبر 625 توليفة عند عتبة جهد محددة."
    ],
    "note": [
      "The sampled combinations describe a grid, with no assumption about production yield.",
      "تصف التوليفات شبكة محددة من القيم دون افتراض نسبة نجاح في الإنتاج."
    ],
    "skills": [
      [
        "Circuit analysis",
        "Numerical integration",
        "Component tolerances"
      ],
      [
        "تحليل الدوائر",
        "التكامل العددي",
        "سماحيات المكونات"
      ]
    ]
  },
  {
    "id": "GridSim",
    "release": "GridSim-Astra",
    "src": "apps/GridSim-Astra.html",
    "name": "GridSim",
    "featured": false,
    "field": "energy",
    "summary": [
      "Test a transmission limit against 8,760 modeled hours of Central Saudi demand.",
      "اختبر أثر حد نقل القدرة على 8760 ساعة من الطلب المقدّر في وسط السعودية."
    ],
    "note": [
      "The two buses and constant transmission losses are hypothetical.",
      "العقدتان وفواقد النقل الثابتة افتراضية."
    ],
    "skills": [
      [
        "Power systems",
        "Hourly dispatch",
        "Energy balance"
      ],
      [
        "نظم القدرة",
        "التوزيع بالساعة",
        "اتزان الطاقة"
      ]
    ]
  },
  {
    "id": "NanoLab",
    "release": "NanoLab-Astra",
    "src": "apps/NanoLab-Astra.html",
    "name": "NanoLab",
    "featured": false,
    "field": "materials",
    "summary": [
      "Follow a wave packet across a barrier and compare the detector balance across three grids.",
      "تتبّع حزمة موجية تعبر حاجزًا وقارن حصيلة الاحتمال على ثلاث شبكات."
    ],
    "note": [
      "The one-dimensional simulation uses absorbing edges and an ideal rectangular barrier.",
      "تستخدم المحاكاة أحادية البعد حدودًا ماصّة وحاجزًا مستطيلًا مثاليًا."
    ],
    "skills": [
      [
        "Wave mechanics",
        "Tunneling",
        "Grid refinement"
      ],
      [
        "ميكانيكا الموجات",
        "النفق الكمومي",
        "تنقيح الشبكة"
      ]
    ]
  },
  {
    "id": "BioPhys",
    "release": "BioPhys-V2",
    "src": "apps/BioPhys-V2.html",
    "name": "BioPhys",
    "featured": false,
    "field": "medical",
    "summary": [
      "Explore 16 biophysics experiments, from oxygen binding to the random motion of tiny beads.",
      "استكشف 16 تجربة في الفيزياء الحيوية، من ارتباط الأكسجين إلى الحركة العشوائية لجسيمات دقيقة."
    ],
    "note": [
      "The oxygen study fits and evaluates the same 41 reference values. It tests a teaching model and has no clinical use.",
      "تستخدم تجربة الأكسجين جدولًا واحدًا من 41 قيمة مرجعية للملاءمة وتقييم الخطأ. النموذج تعليمي ولا يصلح للاستخدام السريري."
    ],
    "skills": [
      [
        "Hill model fitting",
        "Residual analysis",
        "Diffusion estimates"
      ],
      [
        "ملاءمة نموذج هيل",
        "تحليل البواقي",
        "تقدير معامل الانتشار"
      ]
    ]
  },
  {
    "id": "NuclearPower",
    "release": "NuclearPower-V2",
    "src": "apps/NuclearPower-V2.html",
    "name": "NuclearPower",
    "featured": false,
    "field": "medical",
    "summary": [
      "Move the control rods of a virtual reactor and see how its power and its delayed neutron sources respond.",
      "حرّك قضبان التحكم في مفاعل افتراضي وشاهد كيف تستجيب قدرته ومصادر النيوترونات المتأخرة."
    ],
    "note": [
      "The transient model treats the core as a single point and combines the precursors into one group. It cannot predict local conditions inside a reactor.",
      "يُمثّل النموذج قلب المفاعل بنقطة واحدة ويجمع السلائف في فئة واحدة، فلا يصف اختلاف الظروف من موضع إلى آخر داخل القلب."
    ],
    "skills": [
      [
        "Reactor kinetics",
        "Time series analysis",
        "Energy balances"
      ],
      [
        "حركية المفاعلات",
        "تحليل السلاسل الزمنية",
        "موازين الطاقة"
      ]
    ]
  },
  {
    "id": "MicroscopyLab",
    "release": "MicroscopyLab-V2",
    "src": "apps/MicroscopyLab-V2.html",
    "name": "MicroscopyLab",
    "featured": false,
    "field": "optics",
    "summary": [
      "Why does the measured diameter of the same dark region in an SEM image change from 0.870 to 1.006 µm?",
      "لماذا يتغيّر القطر المقاس للمنطقة الداكنة نفسها في صورة المجهر الإلكتروني الماسح من ⁦0.870 µm⁩ إلى ⁦1.006 µm⁩؟"
    ],
    "note": [
      "Raise the brightness threshold for region A from 100 to 120. The lab reports the diameter of a circle matching the selected area. A single view cannot reveal cavity depth.",
      "ارفع عتبة السطوع للمنطقة ⁦A⁩ من ⁦100⁩ إلى ⁦120⁩. نحسب قطر دائرة تساوي مساحتها مساحة البكسلات المحددة. لا تكفي صورة واحدة لمعرفة عمق التجويف."
    ],
    "skills": [
      [
        "Image metrology",
        "Optical MTF",
        "Aliasing"
      ],
      [
        "القياس من الصور",
        "نقل التباين البصري",
        "طيّ التردد"
      ]
    ]
  },
  {
    "id": "GeoMag",
    "release": "GeoMag-V2",
    "src": "apps/GeoMag-V2.html",
    "name": "GeoMag",
    "featured": false,
    "field": "earth",
    "summary": [
      "One magnetic profile fits two possible locations for a buried target. Choose a second line to tell them apart.",
      "يتوافق مقطع مغناطيسي واحد مع موقعين محتملين لهدف مدفون. اختر خط مسح ثانيًا للتمييز بينهما."
    ],
    "note": [
      "The survey is synthetic. Compare both predictions with the second line and see how noise affects the result.",
      "المسح مُحاكى. قارن التنبؤين بقياسات الخط الثاني واختبر أثر الضوضاء في النتيجة."
    ],
    "skills": [
      [
        "Magnetic surveying",
        "Forward modeling",
        "Residual analysis"
      ],
      [
        "المسح المغناطيسي",
        "النمذجة الأمامية",
        "تحليل البواقي"
      ]
    ]
  },
  {
    "id": "AutoPhys",
    "release": "AutoPhys-V3",
    "src": "apps/AutoPhys-V3.html",
    "name": "AutoPhys",
    "featured": false,
    "field": "energy",
    "summary": [
      "How much EV range does cabin cooling cost on a hot day in Riyadh?",
      "كم ينقص مدى السيارة الكهربائية عند تشغيل المكيّف في يوم حار بالرياض؟"
    ],
    "note": [
      "The car and cooling load are simulated. Test two lithium-ion cell models against 49 measured pulses held out of the fit.",
      "السيارة وحمل التكييف افتراضيان. اختبر نموذجين لخلية ليثيوم أيون باستخدام قياسات 49 نبضة استُبعدت من المعايرة."
    ],
    "skills": [
      [
        "Road forces",
        "Battery analysis",
        "Regenerative braking"
      ],
      [
        "قوى مقاومة الحركة",
        "تحليل البطاريات",
        "الكبح التجديدي"
      ]
    ]
  },
  {
    "id": "AtmoLab",
    "name": "AtmoLab",
    "featured": false,
    "field": "earth",
    "summary": [
      "Compare Riyadh balloon soundings with the standard atmosphere at fixed pressure levels.",
      "قارن أرصاد منطاد الرياض بالغلاف الجوي القياسي عند مستويات ضغط محددة."
    ],
    "note": [
      "The comparison uses selected historical soundings. Conditions vary by date and station.",
      "تستخدم المقارنة أرصادًا تاريخية مختارة وتتغيّر الظروف باختلاف المحطة والتاريخ."
    ],
    "skills": [
      [
        "Atmospheric physics",
        "Sounding analysis",
        "Model comparison"
      ],
      [
        "فيزياء الغلاف الجوي",
        "تحليل السبر الجوي",
        "مقارنة النماذج"
      ]
    ],
    "release": "AtmoLab",
    "src": "apps/AtmoLab.html"
  },
  {
    "id": "AcceleratorLab",
    "name": "AcceleratorLab",
    "featured": false,
    "field": "medical",
    "summary": [
      "Adjust two quadrupoles to compare horizontal and vertical widths of a simulated proton beam.",
      "اضبط مغناطيسين رباعيي الأقطاب وقارن عرض حزمة بروتونات محاكاة أفقيًا ورأسيًا."
    ],
    "note": [
      "The screen and beam widths are simulated. The 2 mm limit belongs to the exercise.",
      "يعتمد عرض الحزمة على المحاكاة، وحدّ المليمترين خاص بالتمرين."
    ],
    "skills": [
      [
        "Beam optics",
        "Magnetic focusing",
        "RMS analysis"
      ],
      [
        "بصريات الحزم",
        "التركيز المغناطيسي",
        "تحليل العرض الفعّال"
      ]
    ],
    "release": "AcceleratorLab-V2",
    "src": "apps/AcceleratorLab-V2.html"
  }
];
const upcoming = [];
