
// 
// КАТАЛОГ ТОВАРОВ
const PRODUCTS = [
    {
        id: 1,
        name: "iPhone 16 Pro",
        category: "Смартфоны",
        price: 124990,
        oldPrice: 139990,
        tag: "ХИТ ПРОДАЖ",
        rating: "4.9",
        image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-blacktitanium-select?wid=1200&hei=1200&fmt=png-alpha",
        desc: "Мощный смартфон с профессиональной камерой, титановым корпусом и дисплеем Super Retina XDR.",

        colors: [
            {
                id: "black",
                name: "Чёрный титан",
                hex: "#393A3D",
                image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-blacktitanium-select?wid=1200&hei=1200&fmt=png-alpha"
            },
            {
                id: "white",
                name: "Белый титан",
                hex: "#D9D9D4",
                image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-whitetitanium-select?wid=1200&hei=1200&fmt=png-alpha"
            },
            {
                id: "natural",
                name: "Натуральный титан",
                hex: "#B8B1A5",
                image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-naturaltitanium-select?wid=1200&hei=1200&fmt=png-alpha"
            },
            {
                id: "desert",
                name: "Титан пустыни",
                hex: "#BFA18C",
                image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-deserttitanium-select?wid=1200&hei=1200&fmt=png-alpha"
            }
        ],

        description: `
            iPhone 16 Pro — профессиональный смартфон Apple,
            сочетающий титановый корпус, высокую производительность
            и расширенные возможности мобильной фотографии.

            Дисплей Super Retina XDR с технологией ProMotion
            обеспечивает плавное изображение с адаптивной
            частотой обновления до 120 Гц.

            Процессор A18 Pro рассчитан на ресурсоёмкие приложения,
            обработку фотографий, игры и работу с функциями Apple Intelligence.

            Система камер Fusion 48 Мп, сверхширокоугольная камера
            и телефотокамера позволяют снимать фотографии
            и видео профессионального уровня.
        `,

        specifications: {
            "Дисплей": "6,3 дюйма, Super Retina XDR OLED",
            "Разрешение": "2622 × 1206 пикселей",
            "Частота обновления": "ProMotion, до 120 Гц",
            "Процессор": "Apple A18 Pro",
            "Основная камера": "48 + 48 + 12 Мп",
            "Фронтальная камера": "12 Мп",
            "Материал корпуса": "Титан",
            "Защита": "IP68",
            "Память": "128 / 256 / 512 ГБ / 1 ТБ",
            "Операционная система": "iOS"
        }
    },

    {
        id: 2,
        name: "Sony WH-1000XM5",
        category: "Аудио",
        price: 32990,
        oldPrice: 37990,
        tag: "ВЫБОР РЕДАКЦИИ",
        rating: "4.8",
        image: "https://d1ncau8tqf99kp.cloudfront.net/converted/103364_original_local_1200x1050_v3_converted.webp",
        desc: "Погрузитесь в музыку с адаптивным шумоподавлением и чистым детализированным звуком.",

        colors: [
            {
                id: "black",
                name: "Чёрный",
                hex: "#242424",
                image: "https://d1ncau8tqf99kp.cloudfront.net/converted/103364_original_local_1200x1050_v3_converted.webp"
            },
            {
                id: "silver",
                name: "Серебристый",
                hex: "#D5D3CD",
                image: "https://d1ncau8tqf99kp.cloudfront.net/converted/103375_original_local_1200x1050_v3_converted.webp"
            },
            {
                id: "blue",
                name: "Полуночный синий",
                hex: "#263B59",
                image: "https://d1ncau8tqf99kp.cloudfront.net/converted/111295_original_local_1200x1050_v3_converted.webp"
            },
            {
                id: "pink",
                name: "Дымчато-розовый",
                hex: "#C9B6B7",
                image: "https://d1ncau8tqf99kp.cloudfront.net/converted/122345_original_local_1200x1050_v3_converted.webp"
            }
        ]
    },

    {
        id: 3,
        name: "Apple Watch Series 10",
        category: "Часы",
        price: 45990,
        oldPrice: 49990,
        tag: "НОВИНКА",
        rating: "4.9",
        image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg",
        desc: "Умные часы с большим OLED-дисплеем, мониторингом здоровья и расширенными спортивными функциями.",

        colors: [
            {
                id: "jetblack",
                name: "Чёрный алюминий",
                hex: "#252525",
                image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg"
            },
            {
                id: "rosegold",
                name: "Розовое золото",
                hex: "#D6B2A5",
                image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg"
            },
            {
                id: "silver",
                name: "Серебристый",
                hex: "#C9CBCD",
                image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg"
            },
            {
                id: "slate",
                name: "Сланцевый титан",
                hex: "#555B61",
                image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg"
            },
            {
                id: "gold",
                name: "Золотой титан",
                hex: "#C9AD83",
                image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg"
            },
            {
                id: "natural",
                name: "Натуральный титан",
                hex: "#B8B4AA",
                image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg"
            }
        ],

        description: `
            Apple Watch Series 10 — тонкие умные часы с обновлённым
            дизайном и увеличенной областью отображения информации.

            OLED-дисплей Retina обеспечивает яркое и чёткое изображение.
            Интерфейс watchOS позволяет управлять уведомлениями,
            приложениями, музыкой и повседневными задачами.

            Встроенные датчики отслеживают сердечный ритм,
            физическую активность, сон и другие показатели.
            Часы также поддерживают ЭКГ и уведомления
            об обнаружении признаков апноэ сна в поддерживаемых регионах.

            Водозащита и датчик глубины делают устройство
            подходящим для плавания и водных тренировок.
        `,

        specifications: {
            "Дисплей": "OLED Retina, Always-On",
            "Размер корпуса": "42 или 46 мм",
            "Процессор": "Apple S10 SiP",
            "Встроенная память": "64 ГБ",
            "Операционная система": "watchOS",
            "Датчики": "Пульс, температура, компас, глубиномер",
            "Здоровье": "ЭКГ, пульс, отслеживание сна",
            "Связь": "GPS, Bluetooth, Wi-Fi",
            "Водозащита": "До 50 м",
            "Материалы": "Алюминий или титан"
        }
    },

    {
        id: 4,
        name: "AirPods Pro 2",
        category: "Аудио",
        price: 24990,
        oldPrice: 27990,
        tag: "ПОПУЛЯРНОЕ",
        rating: "4.8",
        image: "https://c.dns-shop.ru/thumb/st4/fit/wm/0/0/3908093ea7d4c4fbdcd0adcfd5769327/4b1c1955a2530fa2de2ad1f4faa496f553779822690c1505f5400e6c34a1dbe1.jpg.webp",
        desc: "Компактные беспроводные наушники с активным шумоподавлением, адаптивным звуком и пространственным аудио.",

        colors: [
            {
                id: "white",
                name: "Белый",
                hex: "#F1F1ED",
                image: "https://c.dns-shop.ru/thumb/st4/fit/wm/0/0/3908093ea7d4c4fbdcd0adcfd5769327/4b1c1955a2530fa2de2ad1f4faa496f553779822690c1505f5400e6c34a1dbe1.jpg.webp"
            }
        ],

        description: `
            AirPods Pro 2 — внутриканальные беспроводные наушники
            с процессором Apple H2 и системой активного шумоподавления.

            Наушники адаптируют звучание под особенности посадки,
            поддерживают режим прозрачности и персонализированное
            пространственное аудио с отслеживанием движений головы.

            Сенсорное управление позволяет регулировать громкость,
            переключать режимы прослушивания и управлять воспроизведением.

            Зарядный футляр MagSafe оснащён динамиком и поддерживает
            поиск с помощью приложения «Локатор».
        `,

        specifications: {
            "Тип": "Внутриканальные, беспроводные",
            "Процессор": "Apple H2",
            "Шумоподавление": "Активное ANC",
            "Режим прозрачности": "Адаптивный",
            "Пространственное аудио": "С динамическим отслеживанием головы",
            "Микрофоны": "Система микрофонов с формированием луча",
            "Защита": "IPX4",
            "Автономность": "До 6 часов прослушивания",
            "Зарядный футляр": "MagSafe, USB-C",
            "Подключение": "Bluetooth"
        }
    },

    {
        id: 5,
        name: "Samsung Galaxy S25",
        category: "Смартфоны",
        price: 89990,
        oldPrice: 99990,
        tag: "СКОРО ХИТ",
        rating: "4.7",
        image: "https://images.samsung.com/is/image/samsung/assets/ie/2501/specs/p1_163x346_Icyblue.jpg",
        desc: "Компактный флагманский смартфон Samsung с процессором Snapdragon 8 Elite for Galaxy, дисплеем Dynamic AMOLED 2X и интеллектуальными функциями Galaxy AI.",

        colors: [
            {
                id: "icyblue",
                name: "Голубой Icyblue",
                hex: "#A9C9DF",
                image: "https://images.samsung.com/is/image/samsung/assets/ie/2501/specs/p1_163x346_Icyblue.jpg"
            },
            {
                id: "navy",
                name: "Тёмно-синий Navy",
                hex: "#344D70",
                image: "https://images.samsung.com/is/image/samsung/assets/ie/2501/specs/p1_163x346_Navy.jpg"
            },
            {
                id: "silver",
                name: "Серебристый Silver Shadow",
                hex: "#92979A",
                image: "https://images.samsung.com/is/image/samsung/assets/ie/2501/specs/p1_163x346_Silver_Shadow.jpg"
            },
            {
                id: "mint",
                name: "Мятный Mint",
                hex: "#A8C9B6",
                image: "https://images.samsung.com/is/image/samsung/assets/ie/2501/specs/p1_163x346_Mint.jpg"
            }
        ],

        storage: [
            { value: 128, price: 89990, oldPrice: 99990 },
            { value: 256, price: 89990, oldPrice: 99990 },
            { value: 512, price: 89990, oldPrice: 99990 }
        ],

        description: `
            Samsung Galaxy S25 сочетает компактный корпус,
            высокую производительность и интеллектуальные возможности Galaxy AI.

            Смартфон оснащён процессором Snapdragon 8 Elite for Galaxy,
            который обеспечивает быструю работу приложений, игр
            и функций искусственного интеллекта.

            Dynamic AMOLED 2X с частотой обновления до 120 Гц
            обеспечивает плавное изображение и насыщенные цвета.

            Основная камера позволяет снимать детализированные фотографии,
            а система Galaxy AI помогает редактировать изображения,
            искать информацию и выполнять повседневные задачи.
        `,

        specifications: {
            "Дисплей": "6,2 дюйма, Dynamic AMOLED 2X",
            "Разрешение": "2340 × 1080 пикселей",
            "Частота обновления": "До 120 Гц",
            "Процессор": "Snapdragon 8 Elite for Galaxy",
            "Оперативная память": "12 ГБ",
            "Основная камера": "50 + 12 + 10 Мп",
            "Фронтальная камера": "12 Мп",
            "Аккумулятор": "4000 мА·ч",
            "Защита": "IP68",
            "Операционная система": "Android 15, One UI 7"
        }
    },

    {
        id: 6,
        name: "JBL Flip 6",
        category: "Аудио",
        price: 8990,
        oldPrice: 10990,
        tag: "ВЫГОДНО",
        rating: "4.6",
        image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw9e823dce/1_JBL_FLIP6_HERO_BLACK_29391_x2.png?sh=535&sw=535",
        desc: "Портативная Bluetooth-колонка с мощным звуком, защитой IP67 и автономностью до 12 часов.",

        colors: [
            {
                id: "black",
                name: "Чёрный",
                hex: "#252525",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw9e823dce/1_JBL_FLIP6_HERO_BLACK_29391_x2.png?sh=535&sw=535"
            },
            {
                id: "teal",
                name: "Бирюзовый",
                hex: "#238E91",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw282fca2b/1_JBL_FLIP6_HERO_TEAL_29399_x1.png?sh=535&sw=535"
            },
            {
                id: "grey",
                name: "Серый",
                hex: "#858585",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw8c89af46/1_JBL_FLIP6_HERO_GREY_29399_x1.png?sh=535&sw=535"
            },
            {
                id: "pink",
                name: "Розовый",
                hex: "#D69BAA",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw3e8e2165/1_JBL_FLIP6_HERO_PINK_29399_x1.png?sh=535&sw=535"
            },
            {
                id: "red",
                name: "Красный",
                hex: "#C73535",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw639255de/1_JBL_FLIP6_HERO_RED_29399_x1.png?sh=535&sw=535"
            },
            {
                id: "blue",
                name: "Синий",
                hex: "#285B9B",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwf3a971a9/1_JBL_FLIP6_HERO_BLUE_29399_x1.png?sh=535&sw=535"
            },
            {
                id: "white",
                name: "Белый",
                hex: "#E9E9E5",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw7bea456b/1_JBL_FLIP6_HERO_WHITE_29399_x1.png?sh=535&sw=535"
            },
            {
                id: "squad",
                name: "Squad",
                hex: "#686D55",
                image: "https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw23d197c1/JBL_FLIP6_SQUAD_HERO_31828_x1.png?sh=535&sw=535"
            }
        ],

        description: `
            JBL Flip 6 — портативная Bluetooth-колонка,
            созданная для прослушивания музыки дома и на открытом воздухе.

            Двухполосная акустическая система включает низкочастотный
            динамик и отдельный твитер, обеспечивая выразительные басы
            и чёткое воспроизведение высоких частот.

            Корпус защищён от воды и пыли по стандарту IP67.
            Благодаря этому колонку можно использовать у бассейна,
            на пляже и во время поездок.

            Функция PartyBoost позволяет объединять совместимые
            колонки JBL для более масштабного звучания.
        `,

        specifications: {
            "Тип": "Портативная Bluetooth-колонка",
            "Мощность": "30 Вт RMS",
            "Частотный диапазон": "63 Гц – 20 кГц",
            "Динамики": "НЧ-динамик и отдельный твитер",
            "Bluetooth": "5.1",
            "Автономность": "До 12 часов",
            "Время зарядки": "Около 2,5 часа",
            "Аккумулятор": "4800 мА·ч",
            "Защита": "IP67",
            "Размеры": "178 × 68 × 72 мм",
            "Вес": "550 г"
        }
    },

    {
        id: 7,
        name: "Xiaomi Smart Band 9",
        category: "Часы",
        price: 6990,
        oldPrice: 7990,
        tag: "ЛЁГКИЙ СТАРТ",
        rating: "4.5",
        image: "https://www.mobilemaya.com/public/media/xiaomi-smart-band-9-midnight-black-official.webp",
        desc: "Фитнес-браслет с AMOLED-дисплеем, мониторингом активности и автономностью до 21 дня.",

        colors: [
            {
                id: "black",
                name: "Полночный чёрный",
                hex: "#292929",
                image: "https://www.mobilemaya.com/public/media/xiaomi-smart-band-9-midnight-black-official.webp"
            },
            {
                id: "silver",
                name: "Ледниковый серебристый",
                hex: "#C8C9C7",
                image: "https://www.mobilemaya.com/public/media/xiaomi-smart-band-9-silver-official.webp"
            },
            {
                id: "rose",
                name: "Мистическая роза",
                hex: "#D8A5AA",
                image: "https://www.mobilemaya.com/public/media/xiaomi-smart-band-9-mystic-rose-official.webp"
            },
            {
                id: "blue",
                name: "Арктический синий",
                hex: "#719BB9",
                image: "https://www.mobilemaya.com/public/media/xiaomi-smart-band-9-blue-official.webp"
            },
            {
                id: "titan",
                name: "Титановый серый",
                hex: "#777B7D",
                image: "https://www.mobilemaya.com/public/media/xiaomi-smart-band-9-titan-gray-official.webp"
            }
        ],

        description: `
            Xiaomi Smart Band 9 — компактный фитнес-браслет
            с ярким AMOLED-дисплеем и металлической рамкой.

            Устройство отслеживает физическую активность,
            сердечный ритм, уровень кислорода в крови и качество сна.

            Более 150 спортивных режимов позволяют фиксировать
            различные виды тренировок, а приложение Mi Fitness
            помогает анализировать собранные данные.

            Аккумулятор обеспечивает до 21 дня работы
            при обычном сценарии использования.
        `,

        specifications: {
            "Дисплей": "1,62 дюйма, AMOLED",
            "Разрешение": "192 × 490 пикселей",
            "Яркость": "До 1200 нит",
            "Частота обновления": "До 60 Гц",
            "Автономность": "До 21 дня",
            "Аккумулятор": "233 мА·ч",
            "Зарядка": "Магнитная",
            "Датчики": "Пульс, SpO₂, акселерометр, гироскоп",
            "Спортивные режимы": "Более 150",
            "Водозащита": "5 ATM",
            "Совместимость": "Android 8.0 и iOS 12.0 или новее",
            "Вес": "15,8 г без ремешка"
        }
    },

    {
        id: 8,
        name: "Anker MagGo Wireless Charger",
        category: "Аксессуары",
        price: 3490,
        oldPrice: 4490,
        tag: "АКСЕССУАР",
        rating: "4.6",
        image: "https://www.ankerjapan.com/cdn/shop/files/A25M7001.jpg?crop=center&height=900&v=1725950013&width=900&utm_source=chatgpt.com",
        desc: "Компактная магнитная беспроводная зарядная станция для одновременной зарядки смартфона и наушников.",

        colors: [
            {
                id: "white",
                name: "Белый",
                hex: "#E9E8E3",
                image: "https://www.ankerjapan.com/cdn/shop/files/A25M7001.jpg?crop=center&height=900&v=1725950013&width=900&utm_source=chatgpt.com"
            }
        ],

        description: `
            Anker MagGo — беспроводная зарядная станция
            с магнитным креплением и поддержкой стандарта Qi2.

            Устройство позволяет одновременно заряжать совместимый
            iPhone и беспроводные наушники с поддержкой Qi.

            Конструкция предусматривает регулировку угла наклона,
            поэтому смартфон можно использовать во время зарядки
            для просмотра уведомлений и видеозвонков.

            Компактный корпус помогает организовать рабочее место
            и уменьшить количество кабелей на столе.
        `,

        specifications: {
            "Тип": "Беспроводная зарядная станция 2-в-1",
            "Стандарт": "Qi2",
            "Максимальная мощность телефона": "15 Вт",
            "Мощность зарядки наушников": "До 5 Вт",
            "Общая мощность": "20 Вт",
            "Вход": "USB-C",
            "Питание": "Адаптер USB-C от 30 Вт",
            "Регулировка наклона": "50–70°",
            "Поворот": "360°",
            "Размеры": "130 × 85 × 85 мм",
            "Вес": "Около 359 г",
            "Совместимость": "iPhone с магнитной беспроводной зарядкой"
        }
    }
];
// ОБЩИЕ ФУНКЦИИ
const money = (value) =>
    new Intl.NumberFormat("ru-RU").format(value) + " ₽";

const getCart = () => {
    const cart = JSON.parse(localStorage.getItem("nexusCart") || "[]");

    return cart.map((item) => {
        const product = PRODUCTS.find(
            (product) => product.id === item.id
        );

        if (!product) {
            return item;
        }

        return {
            ...item,
            qty: item.qty || 1,
            color: item.color ?? product.colors?.[0]?.id ?? null,
            storage: item.storage ?? product.storage?.[0]?.value ?? null
        };
    });
};

const saveCart = (cart) => {
    localStorage.setItem("nexusCart", JSON.stringify(cart));
    updateBadge();
};


function updateBadge() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    const mobileBadge = document.getElementById("cartBadge");
    const desktopBadge = document.getElementById("desktopCartBadge");

    if (mobileBadge) {
        mobileBadge.textContent = count;
    }

    if (desktopBadge) {
        desktopBadge.textContent = count;
    }
}
// РАБОТА С ВАРИАНТАМИ ТОВАРОВ
function getVariant(product, storage) {
    return product.storage?.find(
        (item) => item.value === Number(storage)
    );
}

function getVariantPrice(product, storage) {
    return getVariant(product, storage)?.price ?? product.price;
}

function getVariantOldPrice(product, storage) {
    return getVariant(product, storage)?.oldPrice ?? product.oldPrice;
}

function getProductImage(product, colorId) {
    return product.colors?.find(
        (color) => color.id === colorId
    )?.image || product.image;
}
// КОРЗИНА
function addToCart(id, variant = null) {
    const cart = getCart();
    const product = PRODUCTS.find((item) => item.id === id);

    if (!product) {
        return;
    }

    const color = variant?.color ?? product.colors?.[0]?.id ?? null;
    const storage = variant?.storage ?? product.storage?.[0]?.value ?? null;

    const item = cart.find((cartItem) =>
        cartItem.id === id &&
        cartItem.color === color &&
        cartItem.storage === storage
    );

    if (item) {
        item.qty++;
    } else {
        cart.push({
            id,
            qty: 1,
            color,
            storage
        });
    }

    saveCart(cart);
    toast("Товар добавлен в корзину");
}

function changeQty(id, color, storage, difference) {
    const cart = getCart();

    const item = cart.find((product) =>
        product.id === id &&
        product.color === color &&
        product.storage === storage
    );

    if (item) {
        item.qty = Math.max(1, item.qty + difference);
    }

    saveCart(cart);
    renderCart();
}

function removeItem(id, color, storage) {
    const cart = getCart().filter((item) => !(
        item.id === id &&
        item.color === color &&
        item.storage === storage
    ));

    saveCart(cart);
    renderCart();
}

function toast(message) {
    let toastElement = document.getElementById("toast");

    if (!toastElement) {
        toastElement = document.createElement("div");
        toastElement.id = "toast";
        toastElement.className = "toast-note";
        document.body.append(toastElement);
    }

    toastElement.textContent = message;
    toastElement.classList.add("show");

    setTimeout(() => {
        toastElement.classList.remove("show");
    }, 2300);
}
// КАРТОЧКА ТОВАРА
function productCard(product) {
    return `
        <div class="col-6 col-md-4 col-lg-3 mb-2">
            <article class="card nexus-product-card h-100">
                <a class="nexus-product-image" href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${product.tag ? `<span class="nexus-product-tag">${product.tag}</span>` : ""}
                </a>
                <div class="card-body">
                    <div class="nexus-product-meta"><span>${product.category}</span><span><ion-icon name="star"></ion-icon> ${product.rating}</span></div>
                    <h3 class="nexus-product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
                    <div class="nexus-product-buy">
                        <div><strong>${money(product.price)}</strong><del>${money(product.oldPrice)}</del></div>
                        <button class="btn btn-primary btn-sm nexus-add-button" onclick="addToCart(${product.id})" aria-label="Добавить в корзину"><ion-icon name="add-outline"></ion-icon></button>
                    </div>
                </div>
            </article>
        </div>
    `;
}
// ЗАГРУЗКА КОМПОНЕНТОВ
async function loadComponents() {
    const components = [
        ["header", "components/header.html"],
        ["footer", "components/footer.html"]
    ];

    for (const [id, path] of components) {
        const element = document.getElementById(id);

        if (!element) {
            continue;
        }

        try {
            const response = await fetch(path);

            if (!response.ok) {
                throw new Error("Не удалось загрузить " + path);
            }

            element.innerHTML = await response.text();

        } catch (error) {
            element.innerHTML = id === "header"
                ? `
        <header class="desktop-header">
            <div class="desktop-header-inner">
                <a href="index.html" class="desktop-logo">NEXUS<span>.</span></a>

                <nav class="desktop-nav">
                    <a href="index.html">Главная</a>
                    <a href="catalog.html">Каталог</a>
                    <a href="team.html">О нас</a>
                    <a href="contacts.html">Контакты</a>
                </nav>

                <div class="desktop-actions">
                    <a href="catalog.html" class="desktop-search">
                        <i class="bi bi-search"></i>
                        <span>Поиск товаров</span>
                    </a>

                    <a href="cart.html" class="desktop-cart">
                        <i class="bi bi-bag"></i>
                        <span>Корзина</span>
                        <span class="desktop-cart-badge" id="desktopCartBadge">0</span>
                    </a>
                </div>
            </div>
        </header>
    `
                : "";
        }
    }

    updateBadge();

    const currentPage = location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-link").forEach((link) => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    document.querySelectorAll(".appBottomMenu .item").forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === currentPage
        );
    });
}
// КАТАЛОГ
function renderCatalog() {
    const target = document.getElementById("catalogProducts");

    if (!target) {
        return;
    }

    let category =
        new URLSearchParams(location.search).get("category") || "Все";

    let sort = "popular";

    const countElement = document.getElementById("catalogCount");
    const sortElement = document.getElementById("sortSelect");

    const drawCatalog = () => {
        let products = PRODUCTS.filter((product) => {
            return category === "Все" ||
                product.category === category;
        });

        if (sort === "cheap") {
            products.sort((a, b) => a.price - b.price);
        }

        if (sort === "expensive") {
            products.sort((a, b) => b.price - a.price);
        }

        target.innerHTML = products.map(productCard).join("")
            || '<p class="text-secondary">В этой категории пока нет товаров.</p>';

        if (countElement) {
            countElement.textContent = products.length + " товаров";
        }

        document.querySelectorAll(".filter-pill").forEach((button) => {
            button.classList.toggle(
                "active",
                button.dataset.category === category
            );
        });
    };

    document.querySelectorAll(".filter-pill").forEach((button) => {
        button.addEventListener("click", () => {
            category = button.dataset.category;
            drawCatalog();
        });
    });

    sortElement?.addEventListener("change", (event) => {
        sort = event.target.value;
        drawCatalog();
    });

    drawCatalog();
}
// СТРАНИЦА ТОВАРА
let activeProductVariant = null;

function renderProduct() {
    const element = document.getElementById("productDetail");
    if (!element) return;

    const id = Number(new URLSearchParams(location.search).get("id")) || 1;
    const product = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];
    document.title = product.name + " — NEXUS";

    const hasColors = Boolean(product.colors?.length);
    const hasStorage = Boolean(product.storage?.length);
    activeProductVariant = (hasColors || hasStorage) ? {
        color: hasColors ? product.colors[0].id : null,
        storage: hasStorage ? product.storage[0].value : null
    } : null;

    const currentColor = hasColors ? product.colors[0] : null;
    const currentPrice = hasStorage ? getVariantPrice(product, activeProductVariant.storage) : product.price;
    const currentOldPrice = hasStorage ? getVariantOldPrice(product, activeProductVariant.storage) : product.oldPrice;

    const colorSelector = hasColors ? `
        <div class="nexus-variant-block">
            <div class="nexus-variant-heading"><strong>Цвет</strong><span id="selectedColorName">${currentColor.name}</span></div>
            <div class="nexus-color-options">${product.colors.map((color) => `
                <button type="button" class="color-option ${color.id === currentColor.id ? "active" : ""}" style="--swatch-color:${color.hex}" title="${color.name}" aria-label="${color.name}" onclick="selectProductColor('${color.id}')" data-color="${color.id}"></button>
            `).join("")}</div>
        </div>` : "";

    const storageSelector = hasStorage ? `
        <div class="nexus-variant-block">
            <div class="nexus-variant-heading"><strong>Встроенная память</strong><span id="selectedStorage">${activeProductVariant.storage} ГБ</span></div>
            <div class="nexus-storage-options">${product.storage.map((option, index) => `
                <button type="button" class="storage-option ${index === 0 ? "active" : ""}" data-storage="${option.value}" onclick="selectProductStorage(${option.value})">${option.value} ГБ</button>
            `).join("")}</div>
        </div>` : "";

    const specifications = product.specifications ? `
        <div class="section full mt-2">
            <div class="section-title">Характеристики</div>
            <div class="wide-block pt-2 pb-2 nexus-spec-list">
                ${Object.entries(product.specifications).map(([name, value]) => `<div class="nexus-spec-row"><span>${name}</span><strong>${value}</strong></div>`).join("")}
            </div>
        </div>` : "";

    const fullDescription = product.description ? `
        <div class="section full mt-2">
            <div class="section-title">Описание</div>
            <div class="wide-block pt-2 pb-2"><p class="mb-0">${product.description.trim().replace(/\n\s*/g, " ")}</p></div>
        </div>` : "";

    element.innerHTML = `
        <div class="section full mt-2">
            <div class="nexus-product-hero">
                <div class="nexus-detail-image">
                    <img id="detailProductImage" src="${hasColors ? currentColor.image : product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${product.image}'">
                </div>
                <div class="wide-block pt-3 pb-3 nexus-detail-info">
                    <div class="nexus-detail-category">${product.category} · NEXUS SELECT</div>
                    <div class="nexus-rating"><ion-icon name="star"></ion-icon> ${product.rating} <span>· Отзывы покупателей</span></div>
                    <h1 class="nexus-detail-title">${product.name}</h1>
                    <p class="nexus-detail-description">${product.desc || "Современное устройство для повседневных задач."}</p>
                    ${colorSelector}
                    ${storageSelector}
                    <div class="nexus-detail-price" id="detailProductPrice">${money(currentPrice)} <del>${money(currentOldPrice)}</del></div>
                    <div class="nexus-stock"><span></span> В наличии · Доставка от 1 дня</div>
                    <button class="btn btn-primary btn-lg btn-block mt-3" onclick="addToCart(${product.id}, activeProductVariant)"><ion-icon name="bag-add-outline"></ion-icon> Добавить в корзину</button>
                    <div class="nexus-perks"><span><ion-icon name="car-outline"></ion-icon> Быстрая доставка</span><span><ion-icon name="shield-checkmark-outline"></ion-icon> Гарантия 12 месяцев</span><span><ion-icon name="return-down-back-outline"></ion-icon> Возврат 14 дней</span></div>
                </div>
            </div>
        </div>
        ${fullDescription}
        ${specifications}
        <div class="section full mt-3 mb-3">
            <div class="section-title">Вам также понравится</div>
            <div class="row g-2 px-2">${PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4).map(productCard).join("")}</div>
        </div>
    `;
}
// ОБНОВЛЕНИЕ ВЫБРАННОГО ВАРИАНТА
function updateProductVariant() {
    const id =
        Number(new URLSearchParams(location.search).get("id")) || 1;

    const product = PRODUCTS.find((item) => item.id === id);

    if (!product || !activeProductVariant) {
        return;
    }

    const color = product.colors?.find(
        (item) => item.id === activeProductVariant.color
    );

    const image = document.getElementById("detailProductImage");

    if (image && color) {
        image.onerror = function () {
            this.onerror = null;
            this.src = product.image;
        };

        image.src = color.image;
        image.alt = `${product.name}, цвет ${color.name}`;
    }

    const colorName =
        document.getElementById("selectedColorName");

    if (colorName && color) {
        colorName.textContent = color.name;
    }

    const storageName =
        document.getElementById("selectedStorage");

    if (storageName && activeProductVariant.storage !== null) {
        storageName.textContent =
            activeProductVariant.storage + " ГБ";
    }

    const price = product.storage?.length
        ? getVariantPrice(product, activeProductVariant.storage)
        : product.price;

    const oldPrice = product.storage?.length
        ? getVariantOldPrice(product, activeProductVariant.storage)
        : product.oldPrice;

    const priceElement =
        document.getElementById("detailProductPrice");

    if (priceElement) {
        priceElement.innerHTML = `
            ${money(price)}
            <del>${money(oldPrice)}</del>
        `;
    }

    document.querySelectorAll(".color-option").forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.color === activeProductVariant.color
        );
    });

    document.querySelectorAll(".storage-option").forEach((button) => {
        button.classList.toggle(
            "active",
            Number(button.dataset.storage) ===
            activeProductVariant.storage
        );
    });
}

function selectProductColor(colorId) {
    if (!activeProductVariant) {
        return;
    }

    activeProductVariant.color = colorId;
    updateProductVariant();
}

function selectProductStorage(storage) {
    if (!activeProductVariant) {
        return;
    }

    activeProductVariant.storage = Number(storage);
    updateProductVariant();
}
// СТРАНИЦА КОРЗИНЫ
function renderCart() {
    const element = document.getElementById("cartContent");
    if (!element) return;

    const cart = getCart();

    if (!cart.length) {
        element.innerHTML = `
            <div class="section full">
                <div class="wide-block text-center nexus-empty">
                    <ion-icon name="bag-outline"></ion-icon>
                    <h3>Корзина пока пуста</h3>
                    <p>Самое время найти гаджет, который вам понравится.</p>
                    <a class="btn btn-primary" href="catalog.html">Перейти в каталог</a>
                </div>
            </div>`;
        return;
    }

    let total = 0;

    const cartItems = cart.map((cartItem) => {
        const product = PRODUCTS.find(
            (item) => item.id === cartItem.id
        );

        if (!product) return "";

        const price = getVariantPrice(product, cartItem.storage);
        const color = product.colors?.find(
            (item) => item.id === cartItem.color
        );

        total += price * cartItem.qty;

        const variantInfo = [
            color ? `Цвет: ${color.name}` : "",
            cartItem.storage ? `Память: ${cartItem.storage} ГБ` : ""
        ].filter(Boolean).join(" · ");

        return `
            <li class="nexus-cart-row">
                <img
                    src="${getProductImage(product, cartItem.color)}"
                    alt="${product.name}"
                    onerror="this.onerror=null;this.src='${product.image}'"
                >

                <div class="nexus-cart-main">
                    <a href="product.html?id=${product.id}">
                        ${product.name}
                    </a>
                    <small>${variantInfo || product.category}</small>
                    <strong>${money(price)}</strong>
                </div>

                <div class="nexus-cart-actions">
                    <div class="stepper stepper-secondary">
                        <button
                            type="button"
                            class="stepper-button"
                            data-cart-action="decrease"
                            data-id="${product.id}"
                            data-color="${cartItem.color ?? ""}"
                            data-storage="${cartItem.storage ?? ""}"
                            aria-label="Уменьшить количество"
                        >−</button>

                        <input
                            type="text"
                            value="${cartItem.qty}"
                            readonly
                            aria-label="Количество"
                        >

                        <button
                            type="button"
                            class="stepper-button"
                            data-cart-action="increase"
                            data-id="${product.id}"
                            data-color="${cartItem.color ?? ""}"
                            data-storage="${cartItem.storage ?? ""}"
                            aria-label="Увеличить количество"
                        >+</button>
                    </div>

                    <button
                        type="button"
                        class="nexus-remove"
                        data-cart-action="remove"
                        data-id="${product.id}"
                        data-color="${cartItem.color ?? ""}"
                        data-storage="${cartItem.storage ?? ""}"
                        aria-label="Удалить товар"
                    >
                        <ion-icon name="trash-outline"></ion-icon>
                    </button>
                </div>
            </li>`;
    }).join("");

    element.innerHTML = `
        <div class="nexus-cart-layout">

            <div class="section full mt-2 nexus-cart-products">
                <div class="section-title">Ваши товары</div>

                <div class="wide-block pt-0 pb-0">
                    <ul class="nexus-cart-list">
                        ${cartItems}
                    </ul>
                </div>
            </div>

            <div class="section mt-2 mb-3 nexus-cart-summary">
                <div class="card nexus-summary">
                    <div class="card-body">
                        <h3 class="card-title">Ваш заказ</h3>

                        <div class="nexus-summary-line">
                            <span>Товары</span>
                            <strong>${money(total)}</strong>
                        </div>

                        <div class="nexus-summary-line">
                            <span>Доставка</span>
                            <strong class="text-success">Бесплатно</strong>
                        </div>

                        <div class="divider mt-2 mb-2"></div>

                        <div class="nexus-summary-line nexus-total">
                            <span>Итого</span>
                            <strong>${money(total)}</strong>
                        </div>

                        <a
                            class="btn btn-primary btn-lg btn-block mt-3"
                            href="checkout.html"
                        >
                            Перейти к оформлению
                            <ion-icon name="arrow-forward-outline"></ion-icon>
                        </a>

                        <small class="nexus-summary-note">
                            Безопасная оплата · Гарантия качества
                        </small>
                    </div>
                </div>
            </div>

        </div>`;
}
// ОФОРМЛЕНИЕ ЗАКАЗА
function renderCheckout() {
    const element = document.getElementById("checkoutContent");

    if (!element) return;

    const cart = getCart();

    if (!cart.length) {
        element.innerHTML = `
            <div class="nexus-empty">
                <ion-icon name="bag-outline"></ion-icon>
                <h3>Сначала добавьте товары в корзину</h3>
                <p>Выберите понравившиеся товары в нашем каталоге.</p>
                <a class="btn btn-primary" href="catalog.html">
                    Перейти в каталог
                </a>
            </div>
        `;
        return;
    }

    const validItems = cart.map((cartItem) => {
        const product = PRODUCTS.find(
            (item) => item.id === cartItem.id
        );

        if (!product) return null;

        const price = getVariantPrice(product, cartItem.storage);
        const color = product.colors?.find(
            (item) => item.id === cartItem.color
        );

        const variantInfo = [
            color ? color.name : "",
            cartItem.storage ? `${cartItem.storage} ГБ` : ""
        ].filter(Boolean).join(" · ");

        return {
            product,
            cartItem,
            price,
            variantInfo,
            image: getProductImage(product, cartItem.color)
        };
    }).filter(Boolean);

    const total = validItems.reduce(
        (sum, item) => sum + item.price * item.cartItem.qty,
        0
    );

    const totalCount = validItems.reduce(
        (sum, item) => sum + item.cartItem.qty,
        0
    );

    const orderItems = validItems.map((item) => `
        <div class="nexus-checkout-item">
            <div class="nexus-checkout-item-image">
                <img
                    src="${item.image}"
                    alt="${item.product.name}"
                    onerror="this.onerror=null;this.src='${item.product.image}'"
                >
                <span>${item.cartItem.qty}</span>
            </div>

            <div class="nexus-checkout-item-info">
                <strong>${item.product.name}</strong>
                ${item.variantInfo
            ? `<span>${item.variantInfo}</span>`
            : `<span>${item.product.category}</span>`
        }
            </div>

            <strong class="nexus-checkout-item-price">
                ${money(item.price * item.cartItem.qty)}
            </strong>
        </div>
    `).join("");

    element.innerHTML = `
        <div class="nexus-checkout-layout">

            <section class="nexus-checkout-panel">
                <div class="nexus-checkout-heading">
                    <span class="nexus-checkout-step">01</span>
                    <div>
                        <h2>Данные получателя</h2>
                        <p>Укажите контактную информацию для доставки.</p>
                    </div>
                </div>

                <form id="orderForm" class="nexus-checkout-form">

                    <div class="nexus-checkout-fields">
                        <div class="nexus-checkout-field">
                            <label for="orderName">Имя и фамилия</label>
                            <input
                                id="orderName"
                                class="form-control"
                                name="name"
                                type="text"
                                placeholder="Иван Иванов"
                                autocomplete="name"
                                required
                            >
                        </div>

                        <div class="nexus-checkout-field">
                            <label for="orderPhone">Телефон</label>
                            <input
                                id="orderPhone"
                                class="form-control"
                                name="phone"
                                type="tel"
                                placeholder="+7 (___) ___-__-__"
                                autocomplete="tel"
                                required
                            >
                        </div>

                        <div class="nexus-checkout-field nexus-checkout-field-full">
                            <label for="orderEmail">E-mail</label>
                            <input
                                id="orderEmail"
                                class="form-control"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                autocomplete="email"
                                required
                            >
                        </div>

                        <div class="nexus-checkout-field nexus-checkout-field-full">
                            <label for="orderAddress">Адрес доставки</label>
                            <input
                                id="orderAddress"
                                class="form-control"
                                name="address"
                                type="text"
                                placeholder="Город, улица, дом, квартира"
                                autocomplete="street-address"
                                required
                            >
                        </div>

                        <div class="nexus-checkout-field nexus-checkout-field-full">
                            <label for="orderPayment">Способ оплаты</label>
                            <select
                                class="form-control custom-select"
                                id="orderPayment"
                                name="payment"
                            >
                                <option>Картой при получении</option>
                                <option>Онлайн-картой</option>
                                <option>Наличными курьеру</option>
                            </select>
                        </div>

                        <div class="nexus-checkout-field nexus-checkout-field-full">
                            <label for="orderComment">
                                Комментарий к заказу
                                <span>Необязательно</span>
                            </label>
                            <textarea
                                class="form-control"
                                id="orderComment"
                                name="comment"
                                rows="3"
                                placeholder="Дополнительная информация для курьера"
                            ></textarea>
                        </div>
                    </div>

                    <div class="nexus-checkout-submit">
                        <button
                            type="submit"
                            class="btn btn-primary btn-lg"
                        >
                            Подтвердить заказ
                            <ion-icon name="arrow-forward-outline"></ion-icon>
                        </button>

                        <p>
                            Нажимая кнопку, вы подтверждаете оформление
                            демонстрационного заказа.
                        </p>
                    </div>

                </form>
            </section>

            <aside class="nexus-checkout-order">
                <div class="nexus-checkout-order-heading">
                    <div>
                        <h2>Ваш заказ</h2>
                        <p>${totalCount} ${totalCount === 1 ? "товар" : totalCount < 5 ? "товара" : "товаров"}</p>
                    </div>

                    <a href="cart.html">Изменить</a>
                </div>

                <div class="nexus-checkout-items">
                    ${orderItems}
                </div>

                <div class="nexus-checkout-totals">
                    <div class="nexus-checkout-total-line">
                        <span>Стоимость товаров</span>
                        <strong>${money(total)}</strong>
                    </div>

                    <div class="nexus-checkout-total-line">
                        <span>Доставка</span>
                        <strong class="nexus-checkout-free">Бесплатно</strong>
                    </div>

                    <div class="nexus-checkout-grand-total">
                        <span>Итого к оплате</span>
                        <strong>${money(total)}</strong>
                    </div>
                </div>

                <div class="nexus-checkout-benefits">
                    <div>
                        <ion-icon name="shield-checkmark-outline"></ion-icon>
                        <span>Безопасное оформление</span>
                    </div>

                    <div>
                        <ion-icon name="car-outline"></ion-icon>
                        <span>Бесплатная доставка</span>
                    </div>
                </div>
            </aside>

        </div>
    `;

    document.getElementById("orderForm").addEventListener(
        "submit",
        (event) => {
            event.preventDefault();

            localStorage.removeItem("nexusCart");
            updateBadge();

            element.innerHTML = `
                <div class="nexus-checkout-success">
                    <div class="nexus-checkout-success-icon">
                        <ion-icon name="checkmark-outline"></ion-icon>
                    </div>

                    <h2>Заказ оформлен!</h2>

                    <p>
                        Это демонстрационный сайт:
                        данные не отправляются на сервер.
                        Спасибо за заказ.
                    </p>

                    <a href="catalog.html" class="btn btn-primary">
                        Продолжить покупки
                    </a>
                </div>
            `;
        }
    );
}
// ЗАПУСК ПРИЛОЖЕНИЯ
document.addEventListener("DOMContentLoaded", async () => {

    await loadComponents();

    // Популярные товары на главной странице

    const featuredProducts =
        document.getElementById("featuredProducts");

    if (featuredProducts) {
        featuredProducts.innerHTML = PRODUCTS
            .slice(0, 4)
            .map(productCard)
            .join("");
    }

    // Отрисовка страниц

    renderCatalog();
    renderProduct();
    renderCart();
    renderCheckout();

    // Обработка кнопок корзины через делегирование событий

    const cartContent = document.getElementById("cartContent");

    cartContent?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-cart-action]");

        if (!button || !cartContent.contains(button)) return;

        const action = button.dataset.cartAction;
        const id = Number(button.dataset.id);
        const color = button.dataset.color || null;
        const storage = button.dataset.storage === ""
            ? null
            : Number(button.dataset.storage);

        if (action === "increase") {
            changeQty(id, color, storage, 1);
        }

        if (action === "decrease") {
            changeQty(id, color, storage, -1);
        }

        if (action === "remove") {
            removeItem(id, color, storage);
        }
    });


    // Переключение категорий на главной

    const categoryTrack =
        document.getElementById("categoryTrack");

    document.getElementById("catPrev")?.addEventListener(
        "click",
        () => {
            categoryTrack?.scrollBy({
                left: -300,
                behavior: "smooth"
            });
        }
    );

    document.getElementById("catNext")?.addEventListener(
        "click",
        () => {
            categoryTrack?.scrollBy({
                left: 300,
                behavior: "smooth"
            });
        }
    );

    // Форма обратной связи

    document.getElementById("feedbackForm")?.addEventListener(
        "submit",
        (event) => {
            event.preventDefault();
            event.target.reset();
            toast("Сообщение принято (демо-режим)");
        }
    );

    // Форма уведомлений

    document.getElementById("notifyForm")?.addEventListener(
        "submit",
        (event) => {
            event.preventDefault();
            event.target.reset();
            toast("Вы добавлены в список уведомлений (демо)");
        }
    );

    // Отзывы покупателей

    const stories = [
        [
            "Александр",
            "Заказал смартфон — привезли на следующий день. Всё оригинальное, упаковка идеальная."
        ],
        [
            "Мария",
            "Помогли выбрать наушники под мои задачи. Консультация без навязывания — это ценно."
        ],
        [
            "Дмитрий",
            "Удобный каталог, быстрая доставка и приятные цены. Буду заказывать ещё."
        ],
        [
            "Екатерина",
            "Покупала часы в подарок. Получила именно то, что хотела, спасибо команде!"
        ]
    ];

    document.addEventListener("click", (event) => {
        const button = event.target.closest("[data-story]");

        if (!button) return;

        const index = Number(button.dataset.story);
        const story = stories[index];

        if (!story) return;

        const modalElement = document.getElementById("storyModal");
        const nameElement = document.getElementById("storyName");
        const textElement = document.getElementById("storyText");
        const avatarElement = document.getElementById("storyAvatar");

        if (!modalElement || !nameElement || !textElement || !avatarElement) {
            console.error("Не найдены элементы модального окна историй.");
            return;
        }

        if (typeof bootstrap === "undefined" || !bootstrap.Modal) {
            console.error("Bootstrap JavaScript не загружен.");
            return;
        }

        nameElement.textContent = story[0];
        textElement.textContent = "«" + story[1] + "»";

        const avatar = button.querySelector("img");

        if (avatar) {
            avatarElement.innerHTML = "";
            avatarElement.appendChild(avatar.cloneNode(true));
        }

        bootstrap.Modal.getOrCreateInstance(modalElement).show();
    });
    
    // Таймер акции

    const countdownEnd =
        Date.now() + 3 * 24 * 60 * 60 * 1000;

    setInterval(() => {
        const remaining = Math.max(
            0,
            countdownEnd - Date.now()
        );

        const values = [
            ["days", Math.floor(remaining / 86400000)],
            ["hours", Math.floor(remaining / 3600000) % 24],
            ["minutes", Math.floor(remaining / 60000) % 60],
            ["seconds", Math.floor(remaining / 1000) % 60]
        ];

        for (const [id, value] of values) {
            const element = document.getElementById(id);

            if (element) {
                element.textContent =
                    String(value).padStart(2, "0");
            }
        }
    }, 1000);

    // Service Worker

    if (
        "serviceWorker" in navigator &&
        location.protocol !== "file:"
    ) {
        navigator.serviceWorker
            .register("service-worker.js")
            .catch(() => { });
    }

});
