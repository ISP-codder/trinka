// script.js
// Основной файл JavaScript для сайта сравнения тарифов мобильных операторов

// Мок-данные для демонстрации
const operatorsData = [
	{ id: 1, name: 'МТС', color: 'red', tariffCount: 4, rating: 4.2 },
	{ id: 2, name: 'Билайн', color: '#ffcc00', tariffCount: 4, rating: 4.0 },
	{ id: 3, name: 'МегаФон', color: '#0088cc', tariffCount: 4, rating: 4.3 },
	{ id: 4, name: 'Tele2', color: 'black', tariffCount: 4, rating: 3.9 },
	{ id: 5, name: 'Yota', color: '#00aaff', tariffCount: 4, rating: 4.1 }
]

// Мок-данные тарифов с дополнительной информацией
const tariffsData = [
	{
		id: 1,
		operatorId: 1,
		name: 'Мой Smart',
		price: 400,
		internet: 15,
		minutes: 400,
		sms: 300,
		description:
			'Сбалансированный тариф для общения и интернета. Идеально подходит для активных пользователей, которые много общаются и пользуются мобильным интернетом.',
		popular: true,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей',
			roaming: 'Бесплатные минуты в роуминге по России',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Высокоскоростной интернет до 100 Мбит/с',
			tv: 'Доступ к МТС ТВ',
			cashback: 'Кэшбэк до 20% за покупки у партнеров'
		},
		operatorUrl: 'https://mts.ru/tariffs'
	},
	{
		id: 2,
		operatorId: 1,
		name: 'Мой онлайн',
		price: 290,
		internet: 10,
		minutes: 300,
		sms: 100,
		description:
			'Для тех, кто проводит время в интернете. Экономный вариант для пользователей, предпочитающих общение через интернет-мессенджеры.',
		popular: false,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость интернета до 50 Мбит/с',
			tv: 'Доступ к базовым каналам МТС ТВ',
			cashback: 'Кэшбэк до 10%'
		},
		operatorUrl: 'https://mts.ru/tariffs'
	},
	{
		id: 3,
		operatorId: 2,
		name: 'ВСЁ за 350',
		price: 350,
		internet: 10,
		minutes: 300,
		sms: 0,
		description:
			'Популярный тариф с фиксированной ценой. Простой и понятный тариф без скрытых комиссий и обязательств.',
		popular: true,
		features: {
			socialMedia: 'Безлимитные соцсети и мессенджеры',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость до 80 Мбит/с',
			tv: 'Нет доступа к ТВ',
			cashback: 'Участие в программе "Билайн.Кэшбэк"'
		},
		operatorUrl: 'https://beeline.ru/tariffs'
	},
	{
		id: 4,
		operatorId: 2,
		name: 'ВСЁ за 500',
		price: 500,
		internet: 20,
		minutes: 500,
		sms: 0,
		description:
			'Больше интернета и минут для активных пользователей. Подходит для тех, кто много путешествует по России.',
		popular: false,
		features: {
			socialMedia: 'Безлимитные соцсети и мессенджеры',
			roaming: 'Бесплатные минуты в роуминге',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Высокоскоростной интернет до 150 Мбит/с',
			tv: 'Доступ к Wink (кино и сериалы)',
			cashback: 'Кэшбэк до 15% у партнеров'
		},
		operatorUrl: 'https://beeline.ru/tariffs'
	},
	{
		id: 5,
		operatorId: 3,
		name: 'Включайся! Общайся',
		price: 450,
		internet: 20,
		minutes: 500,
		sms: 100,
		description:
			'Для активного общения. Включает безлимитные звонки на номера МегаФона по всей России.',
		popular: true,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Бесплатные минуты в роуминге',
			messangers: 'Безлимитные мессенджеры и звонки в них',
			speed: 'Скорость интернета до 200 Мбит/с',
			tv: 'Подписка на МегаФон ТВ',
			cashback: 'Бонусы в программе "Спасибо"'
		},
		operatorUrl: 'https://megafon.ru/tariffs'
	},
	{
		id: 6,
		operatorId: 3,
		name: 'Включайся! Смотри',
		price: 600,
		internet: 30,
		minutes: 600,
		sms: 100,
		description:
			'Для любителей онлайн-видео. Специальный тариф для просмотра видео в высоком качестве.',
		popular: false,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Бесплатные минуты и интернет в роуминге',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Безлимитный интернет на максимальной скорости',
			tv: 'Расширенная подписка на МегаФон ТВ',
			cashback: 'Увеличенные бонусы "Спасибо"'
		},
		operatorUrl: 'https://megafon.ru/tariffs'
	},
	{
		id: 7,
		operatorId: 4,
		name: 'Мой Tele2',
		price: 300,
		internet: 10,
		minutes: 300,
		sms: 100,
		description:
			'Базовый тариф для повседневного использования. Простой и выгодный тариф от Tele2.',
		popular: true,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость до 50 Мбит/с',
			tv: 'Нет доступа к ТВ',
			cashback: 'Нет программы кэшбэка'
		},
		operatorUrl: 'https://tele2.ru/tariffs'
	},
	{
		id: 8,
		operatorId: 4,
		name: 'Мой разговор',
		price: 250,
		internet: 5,
		minutes: 400,
		sms: 100,
		description:
			'Для тех, кто много говорит. Идеальный выбор для людей, которые предпочитают голосовое общение.',
		popular: false,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей',
			roaming: 'Платный роуминг',
			messangers: 'Мессенджеры с ограничением трафика',
			speed: 'Базовая скорость интернета',
			tv: 'Нет доступа к ТВ',
			cashback: 'Нет программы кэшбэка'
		},
		operatorUrl: 'https://tele2.ru/tariffs'
	},
	{
		id: 9,
		operatorId: 5,
		name: 'На связи',
		price: 350,
		internet: 15,
		minutes: 400,
		sms: 50,
		description:
			'Современный тариф с гибкими настройками. Возможность менять параметры тарифа под свои нужды.',
		popular: true,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость интернета до 100 Мбит/с',
			tv: 'Доступ к Яндекс.Плюс',
			cashback: 'Баллы Яндекс.Плюс'
		},
		operatorUrl: 'https://yota.ru/tariffs'
	},
	{
		id: 10,
		operatorId: 5,
		name: 'Безлимит',
		price: 700,
		internet: 999,
		minutes: 1000,
		sms: 100,
		description:
			'Практически безлимитный интернет и минуты. Для самых требовательных пользователей.',
		popular: false,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Бесплатные минуты и интернет в роуминге',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Максимальная скорость без ограничений',
			tv: 'Расширенная подписка Яндекс.Плюс',
			cashback: 'Увеличенные баллы Яндекс.Плюс'
		},
		operatorUrl: 'https://yota.ru/tariffs'
	},
	{
		id: 11,
		operatorId: 1,
		name: 'Мой разговор+',
		price: 320,
		internet: 8,
		minutes: 600,
		sms: 200,
		description:
			'Для тех, кто много общается по телефону. Увеличенный пакет минут для активных собеседников.',
		popular: true,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей',
			roaming: 'Бесплатные минуты в роуминге по России',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость интернета до 80 Мбит/с',
			tv: 'Доступ к МТС ТВ',
			cashback: 'Кэшбэк до 15% за покупки у партнеров'
		},
		operatorUrl: 'https://mts.ru/tariffs'
	},
	{
		id: 12,
		operatorId: 1,
		name: 'Мой интернет',
		price: 550,
		internet: 40,
		minutes: 200,
		sms: 50,
		description:
			'Для активных пользователей интернета. Большой пакет трафика для просмотра видео и серфинга.',
		popular: false,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей и видео',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Высокоскоростной интернет до 200 Мбит/с',
			tv: 'Расширенный доступ к МТС ТВ',
			cashback: 'Кэшбэк до 25% за покупки у партнеров'
		},
		operatorUrl: 'https://mts.ru/tariffs'
	},
	{
		id: 13,
		operatorId: 2,
		name: 'ВСЁ за 250',
		price: 250,
		internet: 5,
		minutes: 200,
		sms: 50,
		description:
			'Бюджетный тариф для экономных пользователей. Все необходимое по минимальной цене.',
		popular: true,
		features: {
			socialMedia: 'Безлимитные мессенджеры',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Базовая скорость интернета',
			tv: 'Нет доступа к ТВ',
			cashback: 'Участие в программе "Билайн.Кэшбэк"'
		},
		operatorUrl: 'https://beeline.ru/tariffs'
	},
	{
		id: 14,
		operatorId: 2,
		name: 'ВСЁ за 750',
		price: 750,
		internet: 50,
		minutes: 1000,
		sms: 200,
		description:
			'Премиальный тариф для самых требовательных. Максимальные пакеты интернета и минут.',
		popular: false,
		features: {
			socialMedia: 'Безлимитные соцсети и мессенджеры',
			roaming: 'Бесплатные минуты и интернет в роуминге',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Максимальная скорость интернета',
			tv: 'Премиум подписка Wink',
			cashback: 'Кэшбэк до 30% у партнеров'
		},
		operatorUrl: 'https://beeline.ru/tariffs'
	},
	{
		id: 15,
		operatorId: 3,
		name: 'Включайся! Работай',
		price: 500,
		internet: 25,
		minutes: 400,
		sms: 100,
		description:
			'Для деловых людей. Сбалансированный тариф для работы и общения.',
		popular: true,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Бесплатные минуты в роуминге',
			messangers: 'Безлимитные мессенджеры и звонки в них',
			speed: 'Скорость интернета до 150 Мбит/с',
			tv: 'Подписка на МегаФон ТВ',
			cashback: 'Бонусы в программе "Спасибо"'
		},
		operatorUrl: 'https://megafon.ru/tariffs'
	},
	{
		id: 16,
		operatorId: 3,
		name: 'Включайся! Путешествуй',
		price: 650,
		internet: 35,
		minutes: 700,
		sms: 150,
		description:
			'Для путешественников. Специальные условия для роуминга по России.',
		popular: false,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Бесплатные минуты и интернет в роуминге по России',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Высокоскоростной интернет до 250 Мбит/с',
			tv: 'Расширенная подписка на МегаФон ТВ',
			cashback: 'Увеличенные бонусы "Спасибо"'
		},
		operatorUrl: 'https://megafon.ru/tariffs'
	},
	{
		id: 17,
		operatorId: 4,
		name: 'Мой интернет+',
		price: 350,
		internet: 20,
		minutes: 200,
		sms: 50,
		description:
			'Для любителей интернета. Большой пакет трафика по доступной цене.',
		popular: true,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость до 100 Мбит/с',
			tv: 'Нет доступа к ТВ',
			cashback: 'Нет программы кэшбэка'
		},
		operatorUrl: 'https://tele2.ru/tariffs'
	},
	{
		id: 18,
		operatorId: 4,
		name: 'Мой бизнес',
		price: 800,
		internet: 60,
		minutes: 1500,
		sms: 300,
		description:
			'Корпоративный тариф для бизнеса. Максимальные пакеты для делового общения.',
		popular: false,
		features: {
			socialMedia: 'Безлимитный трафик для соцсетей',
			roaming: 'Бесплатные минуты в роуминге',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Максимальная скорость интернета',
			tv: 'Нет доступа к ТВ',
			cashback: 'Специальные условия для бизнеса'
		},
		operatorUrl: 'https://tele2.ru/tariffs'
	},
	{
		id: 19,
		operatorId: 5,
		name: 'На связи PRO',
		price: 450,
		internet: 25,
		minutes: 600,
		sms: 100,
		description:
			'Продвинутый тариф с расширенными возможностями. Идеальный баланс цены и качества.',
		popular: true,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Бесплатные минуты в роуминге',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость интернета до 150 Мбит/с',
			tv: 'Расширенный доступ к Яндекс.Плюс',
			cashback: 'Увеличенные баллы Яндекс.Плюс'
		},
		operatorUrl: 'https://yota.ru/tariffs'
	},
	{
		id: 20,
		operatorId: 5,
		name: 'Студенческий',
		price: 200,
		internet: 10,
		minutes: 200,
		sms: 50,
		description:
			'Специальный тариф для студентов. Выгодные условия для обучения и общения.',
		popular: true,
		features: {
			socialMedia: 'Безлимитные соцсети',
			roaming: 'Платный роуминг',
			messangers: 'Безлимитные мессенджеры',
			speed: 'Скорость интернета до 50 Мбит/с',
			tv: 'Доступ к базовому Яндекс.Плюс',
			cashback: 'Студенческие скидки у партнеров'
		},
		operatorUrl: 'https://yota.ru/tariffs'
	}
]

// Глобальные переменные состояния
let currentTariffs = [...tariffsData]
let currentOperators = [...operatorsData]
let comparisonList = []
let isGridView = true
let currentTheme = 'light'

// DOM элементы
const tariffsContainer = document.getElementById('tariffs-container')
const operatorsContainer = document.getElementById('operators-container')
const comparisonContainer = document.getElementById('comparison-container')
const comparisonEmpty = document.getElementById('comparison-empty')
const comparisonTableContainer = document.getElementById(
	'comparison-table-container'
)
const loadingIndicator = document.getElementById('loading-indicator')

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
	initTheme()
	loadTariffs()
	loadOperators()
	setupEventListeners()

	// Имитация загрузки данных
	setTimeout(() => {
		loadingIndicator.style.display = 'none'
	}, 1000)
})

// Инициализация темы
function initTheme() {
	const savedTheme = localStorage.getItem('tarifcompare-theme')
	if (savedTheme) {
		currentTheme = savedTheme
		if (savedTheme === 'dark') {
			document.body.classList.add('dark-theme')
			document.getElementById('theme-toggle').innerHTML =
				'<i class="fas fa-sun"></i>'
		}
	}
}

// Загрузка и отображение тарифов
function loadTariffs() {
	tariffsContainer.innerHTML = ''

	if (currentTariffs.length === 0) {
		tariffsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Тарифы не найдены</h3>
                <p>Попробуйте изменить параметры фильтрации</p>
            </div>
        `
		return
	}

	currentTariffs.forEach(tariff => {
		const operator = operatorsData.find(op => op.id === tariff.operatorId)
		const tariffElement = createTariffCard(tariff, operator)
		tariffsContainer.appendChild(tariffElement)
	})
}

// Создание карточки тарифа
function createTariffCard(tariff, operator) {
	const card = document.createElement('div')
	card.className = `tariff-card ${isGridView ? '' : 'list-view'}`
	card.dataset.id = tariff.id

	// Форматирование значений
	const internetText =
		tariff.internet >= 999 ? 'Безлимит' : `${tariff.internet} ГБ`
	const minutesText =
		tariff.minutes >= 1000 ? 'Безлимит' : `${tariff.minutes} мин`

	card.innerHTML = `
        <div class="tariff-header">
            <div class="tariff-operator">
                <div class="operator-logo operator-${operator.name.toLowerCase()}">${operator.name.charAt(0)}</div>
                <span>${operator.name}</span>
                ${tariff.popular ? '<span class="popular-badge">Популярный</span>' : ''}
            </div>
            <h3 class="tariff-name">${tariff.name}</h3>
            <div class="tariff-price">
                ${tariff.price} <span class="tariff-price-period">₽/мес</span>
            </div>
        </div>
        <div class="tariff-features">
            <div class="feature">
                <div class="feature-name">
                    <i class="fas fa-wifi"></i>
                    <span>Интернет</span>
                </div>
                <div class="feature-value">${internetText}</div>
            </div>
            <div class="feature">
                <div class="feature-name">
                    <i class="fas fa-phone-alt"></i>
                    <span>Минуты</span>
                </div>
                <div class="feature-value">${minutesText}</div>
            </div>
            <div class="feature">
                <div class="feature-name">
                    <i class="fas fa-sms"></i>
                    <span>SMS</span>
                </div>
                <div class="feature-value">${tariff.sms > 0 ? `${tariff.sms} шт` : 'Нет'}</div>
            </div>
        </div>
        <div class="tariff-actions">
            <button class="btn btn-primary compare-btn" data-id="${tariff.id}">
                ${comparisonList.includes(tariff.id) ? 'В сравнении' : 'Сравнить'}
            </button>
            <button class="btn btn-secondary details-btn" data-id="${tariff.id}">Подробнее</button>
        </div>
    `

	return card
}

// Загрузка и отображение операторов
function loadOperators() {
	operatorsContainer.innerHTML = ''

	currentOperators.forEach(operator => {
		const operatorElement = createOperatorCard(operator)
		operatorsContainer.appendChild(operatorElement)
	})
}

// Создание карточки оператора
function createOperatorCard(operator) {
	const card = document.createElement('div')
	card.className = 'operator-card'

	// Находим тарифы этого оператора
	const operatorTariffs = tariffsData.filter(
		tariff => tariff.operatorId === operator.id
	)
	const minPrice = Math.min(...operatorTariffs.map(t => t.price))
	const maxPrice = Math.max(...operatorTariffs.map(t => t.price))

	card.innerHTML = `
        <div class="operator-card-logo" style="background-color: ${operator.color}">
            ${operator.name.charAt(0)}
        </div>
        <h3 class="operator-card-name">${operator.name}</h3>
        <p class="operator-card-tariffs">${operator.tariffCount} тарифов</p>
        <p>от ${minPrice} до ${maxPrice} ₽/мес</p>
        <div class="operator-rating">
            <div class="stars">
                ${'★'.repeat(Math.floor(operator.rating))}${'☆'.repeat(5 - Math.floor(operator.rating))}
            </div>
            <span>${operator.rating}</span>
        </div>
    `

	return card
}

// Обновление сравнения
function updateComparison() {
	// Показываем/скрываем пустое состояние
	if (comparisonList.length === 0) {
		comparisonEmpty.style.display = 'flex'
		comparisonTableContainer.style.display = 'none'
		// Удаляем анализатор если он есть
		const existingAnalyzer = document.querySelector('.tariff-analyzer')
		if (existingAnalyzer) {
			existingAnalyzer.remove()
		}
		return
	}

	comparisonEmpty.style.display = 'none'
	comparisonTableContainer.style.display = 'block'

	// Получаем данные для сравнения
	const comparisonTariffs = tariffsData.filter(tariff =>
		comparisonList.includes(tariff.id)
	)

	// Определяем лучшие и худшие значения для каждого параметра
	const bestValues = {
		price: Math.min(...comparisonTariffs.map(t => t.price)), // Чем меньше цена, тем лучше
		internet: Math.max(...comparisonTariffs.map(t => t.internet)), // Чем больше интернет, тем лучше
		minutes: Math.max(...comparisonTariffs.map(t => t.minutes)), // Чем больше минут, тем лучше
		sms: Math.max(...comparisonTariffs.map(t => t.sms)) // Чем больше SMS, тем лучше
	}

	const worstValues = {
		price: Math.max(...comparisonTariffs.map(t => t.price)),
		internet: Math.min(...comparisonTariffs.map(t => t.internet)),
		minutes: Math.min(...comparisonTariffs.map(t => t.minutes)),
		sms: Math.min(...comparisonTariffs.map(t => t.sms))
	}

	// Функция для определения класса в зависимости от значения
	function getValueClass(value, param, tariff) {
		if (comparisonTariffs.length < 2) return 'neutral'

		if (param === 'price') {
			// Для цены: чем меньше, тем лучше
			if (value === bestValues[param]) return 'best'
			if (value === worstValues[param]) return 'worst'
			return 'neutral'
		} else {
			// Для остальных параметров: чем больше, тем лучше
			if (value === bestValues[param]) return 'best'
			if (value === worstValues[param]) return 'worst'
			return 'neutral'
		}
	}

	// Создаем таблицу сравнения
	let tableHTML = `
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Параметр</th>
    `

	// Заголовки с названиями тарифов
	comparisonTariffs.forEach(tariff => {
		const operator = operatorsData.find(op => op.id === tariff.operatorId)
		tableHTML += `<th>${operator.name} - ${tariff.name}</th>`
	})

	tableHTML += `</tr></thead><tbody>`

	// Строка с ценами
	tableHTML += `<tr><td><strong>Цена в месяц</strong></td>`
	comparisonTariffs.forEach(tariff => {
		const valueClass = getValueClass(tariff.price, 'price', tariff)
		tableHTML += `<td><div class="comparison-value ${valueClass}">${tariff.price} ₽</div></td>`
	})
	tableHTML += `</tr>`

	// Строка с интернетом
	tableHTML += `<tr><td><strong>Интернет</strong></td>`
	comparisonTariffs.forEach(tariff => {
		const internetText =
			tariff.internet >= 999 ? 'Безлимит' : `${tariff.internet} ГБ`
		const valueClass = getValueClass(tariff.internet, 'internet', tariff)
		tableHTML += `<td><div class="comparison-value ${valueClass}">${internetText}</div></td>`
	})
	tableHTML += `</tr>`

	// Строка с минутами
	tableHTML += `<tr><td><strong>Минуты</strong></td>`
	comparisonTariffs.forEach(tariff => {
		const minutesText =
			tariff.minutes >= 1000 ? 'Безлимит' : `${tariff.minutes} мин`
		const valueClass = getValueClass(tariff.minutes, 'minutes', tariff)
		tableHTML += `<td><div class="comparison-value ${valueClass}">${minutesText}</div></td>`
	})
	tableHTML += `</tr>`

	// Строка с SMS
	tableHTML += `<tr><td><strong>SMS</strong></td>`
	comparisonTariffs.forEach(tariff => {
		const smsText = tariff.sms > 0 ? `${tariff.sms} шт` : 'Нет'
		const valueClass = getValueClass(tariff.sms, 'sms', tariff)
		tableHTML += `<td><div class="comparison-value ${valueClass}">${smsText}</div></td>`
	})
	tableHTML += `</tr>`

	// Строка с действиями
	tableHTML += `<tr><td><strong>Действия</strong></td>`
	comparisonTariffs.forEach(tariff => {
		tableHTML += `
            <td>
                <button class="btn btn-danger btn-sm remove-comparison-btn" data-id="${tariff.id}">
                    Удалить
                </button>
            </td>
        `
	})
	tableHTML += `</tr>`

	tableHTML += `</tbody></table>`

	comparisonTableContainer.innerHTML = tableHTML

	// Добавляем анализатор тарифов
	addTariffAnalyzer(comparisonTariffs, bestValues, worstValues)

	// Добавляем обработчики для кнопок удаления
	document.querySelectorAll('.remove-comparison-btn').forEach(btn => {
		btn.addEventListener('click', function () {
			const tariffId = parseInt(this.dataset.id)
			removeFromComparison(tariffId)
		})
	})

	// Обновляем кнопки в карточках тарифов
	document.querySelectorAll('.compare-btn').forEach(btn => {
		const tariffId = parseInt(btn.dataset.id)
		if (comparisonList.includes(tariffId)) {
			btn.textContent = 'В сравнении'
			btn.classList.add('btn-success')
			btn.classList.remove('btn-primary')
		} else {
			btn.textContent = 'Сравнить'
			btn.classList.remove('btn-success')
			btn.classList.add('btn-primary')
		}
	})
}

// Добавление тарифа в сравнение
function addToComparison(tariffId) {
	if (!comparisonList.includes(tariffId)) {
		comparisonList.push(tariffId)
		updateComparison()
		showNotification(`Тариф добавлен в сравнение`, 'success')
	} else {
		removeFromComparison(tariffId)
	}
}

// Удаление тарифа из сравнения
function removeFromComparison(tariffId) {
	comparisonList = comparisonList.filter(id => id !== tariffId)
	updateComparison()
	showNotification(`Тариф удален из сравнения`, 'info')
}

// Применение фильтров
function applyFilters() {
	const operatorFilter = document.getElementById('operator-filter').value
	const priceFilter = document.getElementById('price-filter').value
	const internetFilter = document.getElementById('internet-filter').value

	loadingIndicator.style.display = 'flex'

	// Имитация задержки загрузки
	setTimeout(() => {
		let filteredTariffs = [...tariffsData]

		// Фильтр по оператору
		if (operatorFilter !== 'all') {
			// Создаем маппинг значений фильтра на ID операторов
			const operatorMap = {
				mts: 1, // МТС
				beeline: 2, // Билайн
				megafon: 3, // МегаФон
				tele2: 4, // Tele2
				yota: 5 // Yota
			}

			const operatorId = operatorMap[operatorFilter]
			if (operatorId) {
				filteredTariffs = filteredTariffs.filter(
					tariff => tariff.operatorId === operatorId
				)
			}
		}

		// Фильтр по цене
		if (priceFilter !== 'all') {
			if (priceFilter === '0-300') {
				filteredTariffs = filteredTariffs.filter(tariff => tariff.price <= 300)
			} else if (priceFilter === '300-500') {
				filteredTariffs = filteredTariffs.filter(
					tariff => tariff.price > 300 && tariff.price <= 500
				)
			} else if (priceFilter === '500-800') {
				filteredTariffs = filteredTariffs.filter(
					tariff => tariff.price > 500 && tariff.price <= 800
				)
			} else if (priceFilter === '800+') {
				filteredTariffs = filteredTariffs.filter(tariff => tariff.price > 800)
			}
		}

		// Фильтр по интернету
		if (internetFilter !== 'all') {
			if (internetFilter === '0-5') {
				filteredTariffs = filteredTariffs.filter(tariff => tariff.internet <= 5)
			} else if (internetFilter === '5-15') {
				filteredTariffs = filteredTariffs.filter(
					tariff => tariff.internet > 5 && tariff.internet <= 15
				)
			} else if (internetFilter === '15-30') {
				filteredTariffs = filteredTariffs.filter(
					tariff => tariff.internet > 15 && tariff.internet <= 30
				)
			} else if (internetFilter === '30+') {
				filteredTariffs = filteredTariffs.filter(
					tariff => tariff.internet > 30 && tariff.internet < 999
				)
			} else if (internetFilter === 'unlimited') {
				filteredTariffs = filteredTariffs.filter(
					tariff => tariff.internet >= 999
				)
			}
		}

		currentTariffs = filteredTariffs
		loadTariffs()
		loadingIndicator.style.display = 'none'

		showNotification(`Найдено ${filteredTariffs.length} тарифов`, 'success')
	}, 800)
}

// Сброс фильтров
function resetFilters() {
	document.getElementById('operator-filter').value = 'all'
	document.getElementById('price-filter').value = 'all'
	document.getElementById('internet-filter').value = 'all'

	currentTariffs = [...tariffsData]
	loadTariffs()

	showNotification(`Фильтры сброшены`, 'info')
}

// Сортировка по цене
function sortByPrice() {
	currentTariffs.sort((a, b) => a.price - b.price)
	loadTariffs()

	showNotification(`Тарифы отсортированы по цене`, 'info')
}

// Переключение темы
function toggleTheme() {
	if (currentTheme === 'light') {
		document.body.classList.add('dark-theme')
		document.getElementById('theme-toggle').innerHTML =
			'<i class="fas fa-sun"></i>'
		currentTheme = 'dark'
		localStorage.setItem('tarifcompare-theme', 'dark')
	} else {
		document.body.classList.remove('dark-theme')
		document.getElementById('theme-toggle').innerHTML =
			'<i class="fas fa-moon"></i>'
		currentTheme = 'light'
		localStorage.setItem('tarifcompare-theme', 'light')
	}
}

// Переключение вида (сетка/список)
function toggleView(viewType) {
	isGridView = viewType === 'grid'

	if (isGridView) {
		tariffsContainer.classList.remove('list-view')
		document.getElementById('grid-view').classList.add('active')
		document.getElementById('list-view').classList.remove('active')
	} else {
		tariffsContainer.classList.add('list-view')
		document.getElementById('list-view').classList.add('active')
		document.getElementById('grid-view').classList.remove('active')
	}

	// Перезагружаем тарифы для применения нового вида
	loadTariffs()
}

// Блокировка прокрутки body
function lockBodyScroll() {
	document.body.classList.add('modal-open')
	document.body.style.paddingRight = getScrollbarWidth() + 'px' // Компенсируем исчезновение скроллбара
}

// Разблокировка прокрутки body
function unlockBodyScroll() {
	document.body.classList.remove('modal-open')
	document.body.style.paddingRight = ''
}

// Получить ширину скроллбара
function getScrollbarWidth() {
	// Создаем временный элемент для измерения ширины скроллбара
	const outer = document.createElement('div')
	outer.style.visibility = 'hidden'
	outer.style.overflow = 'scroll'
	outer.style.width = '100px'
	outer.style.position = 'absolute'
	outer.style.top = '-9999px'
	document.body.appendChild(outer)

	const inner = document.createElement('div')
	inner.style.width = '100%'
	outer.appendChild(inner)

	const scrollbarWidth = outer.offsetWidth - inner.offsetWidth

	outer.parentNode.removeChild(outer)

	return scrollbarWidth
}

// Показать модальное окно подписки
function showSubscribeModal() {
	lockBodyScroll()
	document.getElementById('subscribe-modal').classList.add('active')
}

// Скрыть модальное окно подписки
function hideSubscribeModal() {
	document.getElementById('subscribe-modal').classList.remove('active')
	unlockBodyScroll()
}

// Показать детали тарифа
function showTariffDetails(tariffId) {
	const tariff = tariffsData.find(t => t.id === tariffId)
	const operator = operatorsData.find(op => op.id === tariff.operatorId)

	if (!tariff || !operator) return

	// Блокируем прокрутку основной страницы
	lockBodyScroll()

	// Форматирование значений
	const internetText =
		tariff.internet >= 999 ? 'Безлимитный' : `${tariff.internet} ГБ`
	const minutesText =
		tariff.minutes >= 1000 ? 'Безлимитные' : `${tariff.minutes} минут`

	// Заполняем заголовок модального окна
	document.getElementById('tariff-details-title').textContent =
		`${operator.name} - ${tariff.name}`

	// Заполняем тело модального окна
	document.getElementById('tariff-details-body').innerHTML = `
        <div class="tariff-details">
            <div class="tariff-details-header">
                <div class="tariff-details-operator">
                    <div class="operator-logo-large operator-${operator.name.toLowerCase()}">
                        ${operator.name.charAt(0)}
                    </div>
                    <div>
                        <h3 class="tariff-details-name">${tariff.name}</h3>
                        <div class="tariff-details-price">${tariff.price} ₽ <span class="tariff-price-period">в месяц</span></div>
                        ${tariff.popular ? '<span class="popular-badge">Популярный</span>' : ''}
                    </div>
                </div>
            </div>
            
            <p class="tariff-details-description">${tariff.description}</p>
            
            <div class="tariff-features-grid">
                <div class="tariff-feature-card">
                    <div class="tariff-feature-icon">
                        <i class="fas fa-wifi"></i>
                    </div>
                    <div class="tariff-feature-title">Интернет</div>
                    <div class="tariff-feature-value">${internetText}</div>
                </div>
                
                <div class="tariff-feature-card">
                    <div class="tariff-feature-icon">
                        <i class="fas fa-phone-alt"></i>
                    </div>
                    <div class="tariff-feature-title">Минуты</div>
                    <div class="tariff-feature-value">${minutesText}</div>
                </div>
                
                <div class="tariff-feature-card">
                    <div class="tariff-feature-icon">
                        <i class="fas fa-sms"></i>
                    </div>
                    <div class="tariff-feature-title">SMS</div>
                    <div class="tariff-feature-value">${tariff.sms > 0 ? `${tariff.sms} шт` : 'Нет'}</div>
                </div>
                
                <div class="tariff-feature-card">
                    <div class="tariff-feature-icon">
                        <i class="fas fa-fire"></i>
                    </div>
                    <div class="tariff-feature-title">Скорость</div>
                    <div class="tariff-feature-value">До 100 Мбит/с</div>
                </div>
            </div>
            
            <div class="tariff-additional-info">
                <h4><i class="fas fa-star"></i> Дополнительные возможности</h4>
                <ul class="tariff-additional-list">
                    <li><i class="fas fa-check-circle"></i> ${tariff.features.socialMedia}</li>
                    <li><i class="fas fa-check-circle"></i> ${tariff.features.messangers}</li>
                    <li><i class="fas fa-check-circle"></i> ${tariff.features.roaming}</li>
                    <li><i class="fas fa-check-circle"></i> ${tariff.features.tv}</li>
                    <li><i class="fas fa-check-circle"></i> ${tariff.features.cashback}</li>
                </ul>
            </div>
            
            <div class="tariff-additional-info">
                <h4><i class="fas fa-info-circle"></i> Условия тарифа</h4>
                <ul class="tariff-additional-list">
                    <li><i class="fas fa-check-circle"></i> Абонентская плата списывается раз в месяц</li>
                    <li><i class="fas fa-check-circle"></i> Неиспользованные минуты и интернет не переносятся</li>
                    <li><i class="fas fa-check-circle"></i> После исчерпания пакета услуги предоставляются по стандартным тарифам</li>
                    <li><i class="fas fa-check-circle"></i> Для новых абонентов требуется покупка SIM-карты</li>
                    <li><i class="fas fa-check-circle"></i> Возможность подключения дополнительных опций</li>
                </ul>
            </div>
            
            <div class="tariff-actions-modal">
                <a href="${tariff.operatorUrl}" target="_blank" class="btn btn-order">
                    <i class="fas fa-shopping-cart"></i> Оформить тариф
                </a>
                <button class="btn btn-primary add-to-comparison-modal-btn" data-id="${tariff.id}">
                    <i class="fas fa-balance-scale"></i> Добавить к сравнению
                </button>
                <button class="btn btn-outline share-tariff-btn" data-id="${tariff.id}">
                    <i class="fas fa-share-alt"></i> Поделиться
                </button>
            </div>
            
            <a href="${tariff.operatorUrl}" target="_blank" class="operator-website-link">
                <i class="fas fa-external-link-alt"></i> Перейти на сайт оператора ${operator.name}
            </a>
        </div>
    `

	// Показываем модальное окно
	document.getElementById('tariff-details-modal').classList.add('active')

	// Добавляем обработчики для кнопок внутри модального окна
	document
		.querySelector('.add-to-comparison-modal-btn')
		.addEventListener('click', function () {
			const tariffId = parseInt(this.dataset.id)
			addToComparison(tariffId)
			showNotification('Тариф добавлен в сравнение', 'success')
		})

	document
		.querySelector('.share-tariff-btn')
		.addEventListener('click', function () {
			const tariffId = parseInt(this.dataset.id)
			shareTariff(tariffId)
		})
}

// Закрыть модальное окно деталей тарифа
function hideTariffDetailsModal() {
	document.getElementById('tariff-details-modal').classList.remove('active')
	// Разблокируем прокрутку основной страницы
	unlockBodyScroll()
}

// Поделиться тарифом
function shareTariff(tariffId) {
	const tariff = tariffsData.find(t => t.id === tariffId)
	const operator = operatorsData.find(op => op.id === tariff.operatorId)

	if (!navigator.share) {
		// Fallback для браузеров без поддержки Web Share API
		const shareText = `Посмотрите тариф "${tariff.name}" от ${operator.name} всего за ${tariff.price}₽/мес!`
		navigator.clipboard.writeText(shareText).then(() => {
			showNotification(
				'Информация о тарифе скопирована в буфер обмена',
				'success'
			)
		})
		return
	}

	const shareData = {
		title: `${tariff.name} - ${operator.name}`,
		text: `Тариф "${tariff.name}" от ${operator.name} за ${tariff.price}₽ в месяц`,
		url: window.location.href
	}

	navigator
		.share(shareData)
		.then(() => showNotification('Спасибо за распространение!', 'success'))
		.catch(err => console.log('Ошибка при использовании Web Share API:', err))
}

// Обработка кликов вне модального окна
function handleModalOutsideClick(event, modalId) {
	if (event.target === document.getElementById(modalId)) {
		if (modalId === 'subscribe-modal') {
			hideSubscribeModal()
		} else if (modalId === 'tariff-details-modal') {
			hideTariffDetailsModal()
		}
	}
}

// Обработка нажатия клавиши Escape
function handleEscapeKey(event) {
	if (event.key === 'Escape') {
		if (
			document.getElementById('subscribe-modal').classList.contains('active')
		) {
			hideSubscribeModal()
		} else if (
			document
				.getElementById('tariff-details-modal')
				.classList.contains('active')
		) {
			hideTariffDetailsModal()
		}
	}
}

// Отправка формы подписки
function submitSubscribeForm(event) {
	event.preventDefault()

	const email = document.getElementById('subscribe-email').value

	// Имитация отправки
	setTimeout(() => {
		showNotification(
			`Спасибо за подписку! На ${email} отправлено письмо с подтверждением.`,
			'success'
		)
		hideSubscribeModal()
		document.getElementById('subscribe-form').reset()
	}, 1000)
}

// Показать уведомление
function showNotification(message, type = 'info') {
	// Создаем элемент уведомления
	const notification = document.createElement('div')
	notification.className = `notification notification-${type}`
	notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `

	// Добавляем стили для уведомления
	notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#2ec4b6' : '#4361ee'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        justify-content: space-between;
        z-index: 2000;
        min-width: 300px;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `

	document.body.appendChild(notification)

	// Добавляем обработчик закрытия
	notification
		.querySelector('.notification-close')
		.addEventListener('click', function () {
			notification.style.animation = 'slideOut 0.3s ease'
			setTimeout(() => {
				notification.remove()
			}, 300)
		})

	// Автоматически закрываем через 5 секунд
	setTimeout(() => {
		if (notification.parentNode) {
			notification.style.animation = 'slideOut 0.3s ease'
			setTimeout(() => {
				if (notification.parentNode) {
					notification.remove()
				}
			}, 300)
		}
	}, 5000)

	// Добавляем стили анимации
	if (!document.querySelector('#notification-styles')) {
		const style = document.createElement('style')
		style.id = 'notification-styles'
		style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            .notification-close {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                margin-left: 15px;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
        `
		document.head.appendChild(style)
	}
}

// Настройка обработчиков событий
function setupEventListeners() {
	// Переключение темы
	document.getElementById('theme-toggle').addEventListener('click', toggleTheme)

	// Применение фильтров
	document
		.getElementById('apply-filters')
		.addEventListener('click', applyFilters)

	// Сброс фильтров
	document
		.getElementById('reset-filters')
		.addEventListener('click', resetFilters)

	// Сортировка по цене
	document
		.getElementById('sort-by-price')
		.addEventListener('click', sortByPrice)

	// Переключение вида
	document
		.getElementById('grid-view')
		.addEventListener('click', () => toggleView('grid'))
	document
		.getElementById('list-view')
		.addEventListener('click', () => toggleView('list'))

	// Очистка сравнения
	document
		.getElementById('clear-comparison')
		.addEventListener('click', function () {
			comparisonList = []
			updateComparison()
			showNotification('Список сравнения очищен', 'info')
		})

	// Мобильное меню
	document
		.getElementById('mobile-menu-btn')
		.addEventListener('click', function () {
			document.getElementById('mobile-menu').classList.add('active')
		})

	document
		.getElementById('mobile-menu-close')
		.addEventListener('click', function () {
			document.getElementById('mobile-menu').classList.remove('active')
		})

	// Подписка
	document
		.getElementById('subscribe-btn')
		.addEventListener('click', showSubscribeModal)
	document
		.getElementById('mobile-subscribe-btn')
		.addEventListener('click', function () {
			document.getElementById('mobile-menu').classList.remove('active')
			setTimeout(showSubscribeModal, 300)
		})

	// Закрытие модальных окон
	document
		.getElementById('subscribe-modal-close')
		.addEventListener('click', hideSubscribeModal)
	document
		.getElementById('tariff-details-close')
		.addEventListener('click', hideTariffDetailsModal)

	// Форма подписки
	document
		.getElementById('subscribe-form')
		.addEventListener('submit', submitSubscribeForm)

	// Обработка кликов вне модальных окон
	document
		.getElementById('subscribe-modal')
		.addEventListener('click', function (event) {
			handleModalOutsideClick(event, 'subscribe-modal')
		})

	document
		.getElementById('tariff-details-modal')
		.addEventListener('click', function (event) {
			handleModalOutsideClick(event, 'tariff-details-modal')
		})

	// Обработка нажатия клавиши Escape
	document.addEventListener('keydown', handleEscapeKey)

	// Плавная прокрутка по якорным ссылкам
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault()

			const targetId = this.getAttribute('href')
			if (targetId === '#') return

			const targetElement = document.querySelector(targetId)
			if (targetElement) {
				// Закрываем мобильное меню если открыто
				document.getElementById('mobile-menu').classList.remove('active')

				window.scrollTo({
					top: targetElement.offsetTop - 80,
					behavior: 'smooth'
				})

				// Обновляем активную ссылку в навигации
				document
					.querySelectorAll('.nav-link, .mobile-nav-link')
					.forEach(link => {
						link.classList.remove('active')
					})

				this.classList.add('active')
			}
		})
	})

	// Обработчики для динамически созданных элементов
	document.addEventListener('click', function (event) {
		// Кнопки сравнения в карточках тарифов
		if (
			event.target.classList.contains('compare-btn') ||
			event.target.closest('.compare-btn')
		) {
			const btn = event.target.classList.contains('compare-btn')
				? event.target
				: event.target.closest('.compare-btn')
			const tariffId = parseInt(btn.dataset.id)
			addToComparison(tariffId)
		}

		// Кнопки подробнее в карточках тарифов
		if (
			event.target.classList.contains('details-btn') ||
			event.target.closest('.details-btn')
		) {
			const btn = event.target.classList.contains('details-btn')
				? event.target
				: event.target.closest('.details-btn')
			const tariffId = parseInt(btn.dataset.id)
			showTariffDetails(tariffId)
		}
	})
}

// Инициализация при загрузке
window.onload = function () {
	// Показываем приветственное сообщение
	setTimeout(() => {
		showNotification(
			'Добро пожаловать! Используйте фильтры для поиска подходящего тарифа.',
			'info'
		)
	}, 1500)
}

// Функция для добавления анализатора тарифов
function addTariffAnalyzer(comparisonTariffs, bestValues, worstValues) {
	// Удаляем существующий анализатор если есть
	const existingAnalyzer = document.querySelector('.tariff-analyzer')
	if (existingAnalyzer) {
		existingAnalyzer.remove()
	}

	// Если только один тариф, не показываем анализатор
	if (comparisonTariffs.length < 2) {
		return
	}

	// Рассчитываем баллы для каждого тарифа
	const tariffScores = comparisonTariffs.map(tariff => {
		let score = 0

		// Цена: чем меньше, тем лучше (максимум 40 баллов)
		const priceScore =
			40 *
			(1 -
				(tariff.price - bestValues.price) /
					(worstValues.price - bestValues.price || 1))
		score += priceScore

		// Интернет: чем больше, тем лучше (максимум 30 баллов)
		const internetScore =
			30 *
			((tariff.internet - worstValues.internet) /
				(bestValues.internet - worstValues.internet || 1))
		score += internetScore

		// Минуты: чем больше, тем лучше (максимум 20 баллов)
		const minutesScore =
			20 *
			((tariff.minutes - worstValues.minutes) /
				(bestValues.minutes - worstValues.minutes || 1))
		score += minutesScore

		// SMS: чем больше, тем лучше (максимум 10 баллов)
		const smsScore =
			10 *
			((tariff.sms - worstValues.sms) / (bestValues.sms - worstValues.sms || 1))
		score += smsScore

		// Бонус за популярность
		if (tariff.popular) {
			score += 5
		}

		return {
			tariff,
			score: Math.round(score * 10) / 10,
			priceScore: Math.round(priceScore * 10) / 10,
			internetScore: Math.round(internetScore * 10) / 10,
			minutesScore: Math.round(minutesScore * 10) / 10,
			smsScore: Math.round(smsScore * 10) / 10
		}
	})

	// Находим лучший тариф
	const bestTariff = tariffScores.reduce((best, current) =>
		current.score > best.score ? current : best
	)

	// Находим оператора для лучшего тарифа
	const bestOperator = operatorsData.find(
		op => op.id === bestTariff.tariff.operatorId
	)

	// Создаем HTML для анализатора
	const analyzerHTML = `
		<div class="tariff-analyzer">
			<div class="analyzer-header">
				<i class="fas fa-chart-line"></i>
				<h3>Анализ тарифов</h3>
			</div>
			<div class="analyzer-result">
				<div class="best-tariff-card">
					<div class="operator-logo operator-${bestOperator.name.toLowerCase()}">
						${bestOperator.name.charAt(0)}
					</div>
					<div class="best-tariff-info">
						<h4>Рекомендуемый тариф: ${bestOperator.name} - ${bestTariff.tariff.name}</h4>
						<p class="best-tariff-reason">
							Общий балл: <strong>${bestTariff.score}/105</strong> • 
							Цена: ${bestTariff.tariff.price}₽ • 
							Интернет: ${bestTariff.tariff.internet >= 999 ? 'Безлимит' : bestTariff.tariff.internet + ' ГБ'}
						</p>
						<p>Этот тариф предлагает лучший баланс цены и возможностей среди выбранных вариантов.</p>
					</div>
				</div>
				
				<div class="analyzer-criteria">
					<h5>Критерии оценки:</h5>
					<ul>
						<li>
							<i class="fas ${bestTariff.priceScore >= 30 ? 'fa-check' : 'fa-times'}"></i>
							<strong>Цена (40 баллов):</strong> ${bestTariff.priceScore} баллов
							<span class="analyzer-detail">${bestTariff.tariff.price === bestValues.price ? 'Самая низкая цена' : 'Не самая низкая цена'}</span>
						</li>
						<li>
							<i class="fas ${bestTariff.internetScore >= 20 ? 'fa-check' : 'fa-times'}"></i>
							<strong>Интернет (30 баллов):</strong> ${bestTariff.internetScore} баллов
							<span class="analyzer-detail">${bestTariff.tariff.internet === bestValues.internet ? 'Самый большой объем интернета' : 'Не самый большой объем'}</span>
						</li>
						<li>
							<i class="fas ${bestTariff.minutesScore >= 15 ? 'fa-check' : 'fa-times'}"></i>
							<strong>Минуты (20 баллов):</strong> ${bestTariff.minutesScore} баллов
							<span class="analyzer-detail">${bestTariff.tariff.minutes === bestValues.minutes ? 'Самый большой пакет минут' : 'Не самый большой пакет'}</span>
						</li>
						<li>
							<i class="fas ${bestTariff.smsScore >= 8 ? 'fa-check' : 'fa-times'}"></i>
							<strong>SMS (10 баллов):</strong> ${bestTariff.smsScore} баллов
							<span class="analyzer-detail">${bestTariff.tariff.sms === bestValues.sms ? 'Самый большой пакет SMS' : 'Не самый большой пакет'}</span>
						</li>
						${
							bestTariff.tariff.popular
								? `
						<li>
							<i class="fas fa-check"></i>
							<strong>Популярность (5 баллов):</strong> +5 баллов
							<span class="analyzer-detail">Популярный тариф среди пользователей</span>
						</li>`
								: ''
						}
					</ul>
				</div>
				
				<div class="analyzer-actions">
					<button class="btn btn-primary" id="show-best-details">
						<i class="fas fa-info-circle"></i> Подробнее о тарифе
					</button>
					<a href="${bestTariff.tariff.operatorUrl}" target="_blank" class="btn btn-success">
						<i class="fas fa-shopping-cart"></i> Оформить тариф
					</a>
				</div>
			</div>
		</div>
	`

	// Добавляем анализатор после таблицы сравнения
	comparisonTableContainer.insertAdjacentHTML('afterend', analyzerHTML)

	// Добавляем обработчик для кнопки "Подробнее о тарифе"
	document
		.getElementById('show-best-details')
		.addEventListener('click', function () {
			showTariffDetails(bestTariff.tariff.id)
		})

	// Добавляем стили для деталей анализатора
	if (!document.querySelector('#analyzer-styles')) {
		const style = document.createElement('style')
		style.id = 'analyzer-styles'
		style.textContent = `
			.analyzer-detail {
				font-size: 0.85rem;
				color: var(--gray-color);
				margin-left: 10px;
				font-style: italic;
			}
			
			.best-tariff-card .operator-logo {
				width: 50px;
				height: 50px;
				font-size: 1.2rem;
			}
			
			.analyzer-result ul {
				margin-top: 10px;
			}
			
			.analyzer-result li {
				display: flex;
				align-items: center;
				gap: 10px;
				padding: 8px 0;
				border-bottom: 1px solid var(--border-color);
			}
			
			.analyzer-result li:last-child {
				border-bottom: none;
			}
			
			.analyzer-result li strong {
				min-width: 150px;
			}
		`
		document.head.appendChild(style)
	}
}
