export const MIN_PEOPLE = 3

export const ADMIN = { name: 'qqq', email: 'qqq@qqq' }

export const PRESENCE = [
  {
    id: 'in',
    title: 'Организатор в раздаче',
    note: 'Ведёшь комнату и сам в жеребьёвке: вишлист, чужой список после раздачи, настройки и список людей.',
    tip: 'Полный доступ организатора плюс участие в обмене.',
  },
  {
    id: 'out',
    title: 'Только организатор',
    note: 'Приглашения, даты и розыгрыш. Себе вишлист не нужен — в паре даритель↔получатель тебя нет.',
    tip: 'Участники видят комнату как обычно. Ты только ведёшь процесс.',
  },
  {
    id: 'guest',
    title: 'В раздаче без админ-панели',
    note: 'Ты в жеребьёвке как обычный участник. Вкладка «Люди» и чужие вишлисты скрыты — нельзя подсмотреть.',
    tip: 'Настройки комнаты остаются. Отличается от «Организатор в раздаче»: нет доступа к чужим спискам до раздачи.',
  },
]

export const CURRENCIES = [
  { id: 'BYN', label: 'бел. рубль', short: 'Br' },
  { id: 'RUB', label: 'рос. рубль', short: '₽' },
  { id: 'USD', label: 'доллар', short: '$' },
  { id: 'EUR', label: 'евро', short: '€' },
]

export const DEFAULT_CURRENCY = 'BYN'

export function isAdminUser(user) {
  if (!user?.name || !user?.email) return false
  return user.name.trim().toLowerCase() === ADMIN.name && user.email.trim().toLowerCase() === ADMIN.email
}

export function canManageRoom(user, room) {
  return Boolean(room && isAdminUser(user) && room.presence !== 'guest')
}

export function readPresence(value) {
  return PRESENCE.some((item) => item.id === value) ? value : 'in'
}

export function roomMark(room) {
  if (room?.presence === 'out') return 'только организатор'
  if (room?.presence === 'guest') return 'в раздаче без админ-панели'
  return 'организатор в раздаче'
}

export const THEMES = {
  newyear: {
    id: 'newyear',
    label: 'Новый год',
    particle: 'snow',
    particleLabel: 'снег',
    paper: '#fcf4f2',
    ink: '#32131d',
    blob: '#d3e3ee',
    blob2: '#fbcddd',
    deep: '#7f9aaf',
    band: '#d3e3ee',
  },
  autumn: {
    id: 'autumn',
    label: 'Осень',
    particle: 'rain',
    particleLabel: 'дождь',
    paper: '#fcf4f2',
    ink: '#32131d',
    blob: '#eab18b',
    blob2: '#ffe8ae',
    deep: '#6b3e32',
    band: '#eab18b',
  },
  birthday: {
    id: 'birthday',
    label: 'День рождения',
    particle: 'confetti',
    particleLabel: 'конфетти',
    paper: '#fcf4f2',
    ink: '#32131d',
    blob: '#fbcddd',
    blob2: '#ffe8ae',
    deep: '#dc6487',
    band: '#fbcddd',
  },
  casual: {
    id: 'casual',
    label: 'Без повода',
    particle: 'confetti',
    particleLabel: 'искры',
    paper: '#fcf4f2',
    ink: '#32131d',
    blob: '#ddeddd',
    blob2: '#e5d7f6',
    deep: '#5a7a5a',
    band: '#ddeddd',
  },
}

const tone = (id, name, note, base, soft, deep, ink) => ({
  id,
  name,
  note,
  base,
  soft,
  deep,
  ink,
})

export const PALETTES = {
  newyear: [
    tone('ny-hvoya', 'Хвоя', '', '#0F7A45', '#ABD0BD', '#084325', '#f4f1ea'),
    tone('ny-iskra', 'Искра', '', '#F5C400', '#FBEAA5', '#866B00', '#1c1410'),
    tone('ny-klyukva', 'Клюква', '', '#D61F4A', '#F0B0BF', '#751128', '#f4f1ea'),
    tone('ny-iney', 'Иней', '', '#A8D8EA', '#E0F1F7', '#5C7680', '#1c1410'),
    tone('ny-kakao', 'Какао', '', '#8B4518', '#D6BDAE', '#4C250D', '#f4f1ea'),
    tone('ny-polnoch', 'Полночь', '', '#14213D', '#ACB1BB', '#0B1221', '#f4f1ea'),
    tone('ny-zarya', 'Заря', '', '#FF8FAB', '#FFD7E1', '#8C4E5E', '#1c1410'),
    tone('ny-sever', 'Север', '', '#2A6F8F', '#B4CCD7', '#173D4E', '#f4f1ea'),
    tone('ny-sneg', 'Снег', '', '#F2F5F8', '#FAFBFC', '#858688', '#1c1410'),
    tone('ny-sliva', 'Слива', '', '#7B2D8E', '#D0B5D7', '#43184E', '#f4f1ea'),
    tone('ny-yantar', 'Янтарь', '', '#FF9F1C', '#FFDDAF', '#8C570F', '#1c1410'),
    tone('ny-biryuza', 'Бирюза', '', '#0D9488', '#AAD9D5', '#07514A', '#f4f1ea'),
    tone('ny-bagrec', 'Багрец', '', '#9B1B30', '#DCAFB6', '#550E1A', '#f4f1ea'),
    tone('ny-laym', 'Лайм', '', '#84CC16', '#D3EDAD', '#48700C', '#1c1410'),
    tone('ny-indigo', 'Индиго', '', '#4338CA', '#BDB9EC', '#241E6F', '#f4f1ea'),
    tone('ny-korall', 'Коралл', '', '#FF6B4A', '#FFCBBF', '#8C3A28', '#1c1410'),
    tone('ny-slanec', 'Сланец', '', '#64748B', '#C8CED6', '#373F4C', '#f4f1ea'),
    tone('ny-zoloto', 'Золото', '', '#D4A017', '#EFDDAD', '#74580C', '#1c1410'),
    tone('ny-fiolet', 'Фиолет', '', '#A855F7', '#E0C3FC', '#5C2E87', '#f4f1ea'),
    tone('ny-myata', 'Мята', '', '#34D399', '#B7EFDB', '#1C7454', '#1c1410'),
    tone('ny-moroshka', 'Морошка', '', '#F0A500', '#F9DFA5', '#845A00', '#1c1410'),
    tone('ny-glintveyn', 'Глинтвейн', '', '#8B1E3F', '#D6B0BB', '#4C1022', '#f4f1ea'),
    tone('ny-el', 'Ель', '', '#1B4332', '#AFBDB7', '#0E241B', '#f4f1ea'),
    tone('ny-sosulka', 'Сосулька', '', '#CFFAFE', '#EEFDFE', '#71898B', '#1c1410'),
    tone('ny-varezhka', 'Варежка', '', '#E11D48', '#F4AFBE', '#7B0F27', '#f4f1ea'),
    tone('ny-imbir', 'Имбирь', '', '#D97706', '#F1CFA7', '#774103', '#f4f1ea'),
    tone('ny-korica', 'Корица', '', '#9A3412', '#DBB7AC', '#541C09', '#f4f1ea'),
    tone('ny-mandarin', 'Мандарин', '', '#F97316', '#FCCEAD', '#883F0C', '#1c1410'),
    tone('ny-shampanskoe', 'Шампанское', '', '#FDE68A', '#FEF6D6', '#8B7E4B', '#1c1410'),
    tone('ny-pudra', 'Пудра', '', '#FBCFE8', '#FDEEF6', '#8A717F', '#1c1410'),
    tone('ny-polyarnaya', 'Полярная', '', '#38BDF8', '#B9E7FC', '#1E6788', '#1c1410'),
    tone('ny-zvezdnyy', 'Звёздный', '', '#FDE047', '#FEF4BE', '#8B7B27', '#1c1410'),
    tone('ny-salyut', 'Салют', '', '#EF4444', '#F9BDBD', '#832525', '#f4f1ea'),
    tone('ny-mishura', 'Мишура', '', '#A3E635', '#DEF6B8', '#597E1D', '#1c1410'),
    tone('ny-karamel', 'Карамель', '', '#E4881D', '#F5D5AF', '#7D4A0F', '#1c1410'),
    tone('ny-kedr', 'Кедр', '', '#3F6212', '#BBC8AC', '#223509', '#f4f1ea'),
    tone('ny-ryabina', 'Рябина', '', '#DC2626', '#F2B3B3', '#791414', '#f4f1ea'),
    tone('ny-vishnya', 'Вишня', '', '#BE123C', '#E8ACBA', '#680921', '#f4f1ea'),
    tone('ny-granat', 'Гранат', '', '#9F1239', '#DDACB9', '#57091F', '#f4f1ea'),
    tone('ny-lavanda', 'Лаванда', '', '#A78BFA', '#E0D6FD', '#5B4C89', '#1c1410'),
    tone('ny-oblako', 'Облако', '', '#E2E8F0', '#F4F6F9', '#7C7F84', '#1c1410'),
    tone('ny-led', 'Лёд', '', '#BAE6FD', '#E6F6FE', '#667E8B', '#1c1410'),
    tone('ny-ugol', 'Уголь', '', '#1F2937', '#B0B4B9', '#11161E', '#f4f1ea'),
    tone('ny-pepel', 'Пепел', '', '#9CA3AF', '#DCDEE3', '#555960', '#1c1410'),
    tone('ny-med', 'Медь', '', '#B45309', '#E4C2A8', '#632D04', '#f4f1ea'),
    tone('ny-bronza', 'Бронза', '', '#A16207', '#DEC8A8', '#583503', '#f4f1ea'),
    tone('ny-sapfir', 'Сапфир', '', '#1D4ED8', '#AFC1F1', '#0F2A76', '#f4f1ea'),
    tone('ny-izumrud', 'Изумруд', '', '#059669', '#A7DACA', '#025239', '#f4f1ea'),
    tone('ny-rubin', 'Рубин', '', '#EC2E5F', '#F8B5C7', '#811934', '#f4f1ea'),
    tone('ny-topaz', 'Топаз', '', '#F59E0B', '#FBDDA9', '#865606', '#1c1410'),
    tone('ny-zhemchug', 'Жемчуг', '', '#F8FAFC', '#FCFDFD', '#88898A', '#1c1410'),
    tone('ny-marmelad', 'Мармелад', '', '#FB923C', '#FDD8BA', '#8A5021', '#1c1410'),
    tone('ny-pryanik', 'Пряник', '', '#92400E', '#D8BCAA', '#502307', '#f4f1ea'),
    tone('ny-vanil', 'Ваниль', '', '#FEF3C7', '#FEFAEB', '#8B856D', '#1c1410'),
    tone('ny-shokolad', 'Шоколад', '', '#78350F', '#CFB8AB', '#421D08', '#f4f1ea'),
    tone('ny-slivki', 'Сливки', '', '#FFF7ED', '#FFFCF8', '#8C8782', '#1c1410'),
    tone('ny-snegir', 'Снегирь', '', '#B91C1C', '#E6AFAF', '#650F0F', '#f4f1ea'),
    tone('ny-olen', 'Олень', '', '#AC731E', '#E1CEB0', '#5E3F10', '#f4f1ea'),
    tone('ny-hrustal', 'Хрусталь', '', '#E0F2FE', '#F4FAFE', '#7B858B', '#1c1410'),
    tone('ny-perlamutr', 'Перламутр', '', '#FCE7F3', '#FDF6FA', '#8A7F85', '#1c1410'),
    tone('ny-akvamarin', 'Аквамарин', '', '#22D3EE', '#B1EFF9', '#127482', '#1c1410'),
    tone('ny-malahit', 'Малахит', '', '#047857', '#A7CFC4', '#02422F', '#f4f1ea'),
    tone('ny-opal', 'Опал', '', '#F5D0FE', '#FBEEFE', '#86728B', '#1c1410'),
    tone('ny-ametist', 'Аметист', '', '#7C3AED', '#D1BAF8', '#441F82', '#f4f1ea'),
    tone('ny-vasilek', 'Василёк', '', '#3B82F6', '#BAD3FB', '#204787', '#f4f1ea'),
    tone('ny-okean', 'Океан', '', '#0369A1', '#A6CADE', '#013958', '#f4f1ea'),
    tone('ny-polyana', 'Поляна', '', '#4ADE80', '#BFF3D2', '#287A46', '#1c1410'),
    tone('ny-zakat', 'Закат', '', '#04842D', '#A7D3B5', '#024818', '#f4f1ea'),
    tone('ny-rassvet', 'Рассвет', '', '#FDA4AF', '#FEDFE3', '#8B5A60', '#1c1410'),
    tone('ny-polnolunie', 'Полнолуние', '', '#CBD5E1', '#ECF0F4', '#6F757B', '#1c1410'),
    tone('ny-siyanie', 'Сияние', '', '#67E8F9', '#C9F6FC', '#387F88', '#1c1410'),
    tone('ny-metel', 'Метель', '', '#F1F5F9', '#FAFBFC', '#848688', '#1c1410'),
    tone('ny-vyuga', 'Вьюга', '', '#94A3B8', '#D9DEE6', '#515965', '#1c1410'),
    tone('ny-girlyanda', 'Гирлянда', '', '#22C55E', '#B1EAC6', '#126C33', '#f4f1ea'),
    tone('ny-svecha', 'Свеча', '', '#FBBF24', '#FDE8B2', '#8A6913', '#1c1410'),
    tone('ny-ogonek', 'Огонёк', '', '#0F9544', '#ABD9BD', '#085125', '#f4f1ea'),
    tone('ny-kolokolchik', 'Колокольчик', '', '#FACC15', '#FDEDAD', '#89700B', '#1c1410'),
    tone('ny-sharik', 'Шарик', '', '#FA555B', '#FDC3C5', '#892E32', '#f4f1ea'),
    tone('ny-moroz', 'Мороз', '', '#7DD3FC', '#D1EFFD', '#44748A', '#1c1410'),
    tone('ny-steklo', 'Стекло', '', '#E0E7FF', '#F4F6FF', '#7B7F8C', '#1c1410'),
    tone('ny-noyabr', 'Ноябрь', '', '#78716C', '#CFCDCB', '#423E3B', '#f4f1ea'),
    tone('ny-dekabr', 'Декабрь', '', '#1E3A5F', '#B0BAC7', '#101F34', '#f4f1ea'),
    tone('ny-kanun', 'Канун', '', '#312E81', '#B6B5D2', '#1A1946', '#f4f1ea'),
    tone('ny-kuranty', 'Куранты', '', '#CA8A04', '#ECD6A7', '#6F4B02', '#1c1410'),
    tone('ny-elka', 'Ёлка', '', '#166534', '#ADC9B7', '#0C371C', '#f4f1ea'),
    tone('ny-shishka', 'Шишка', '', '#834626', '#D3BEB3', '#482614', '#f4f1ea'),
    tone('ny-hvoynyy', 'Хвойный', '', '#14532D', '#ACC2B5', '#0B2D18', '#f4f1ea'),
    tone('ny-vatrushka', 'Ватрушка', '', '#08F7A1', '#A8FCDE', '#048758', '#1c1410'),
    tone('ny-beze', 'Безе', '', '#FFF1F2', '#FFFAFA', '#8C8485', '#1c1410'),
    tone('ny-kashtan', 'Каштан', '', '#7C2D12', '#D1B5AC', '#441809', '#f4f1ea'),
    tone('ny-funduk', 'Фундук', '', '#9D5125', '#DCC2B2', '#562C14', '#f4f1ea'),
    tone('ny-mindal', 'Миндаль', '', '#D6B48B', '#F0E4D6', '#75634C', '#1c1410'),
    tone('ny-glyase', 'Глясе', '', '#E7E5E4', '#F6F5F5', '#7F7D7D', '#1c1410'),
    tone('ny-kakaopyl', 'Какаопыль', '', '#B78435', '#E5D3B8', '#64481D', '#f4f1ea'),
    tone('ny-snezhnaya', 'Снежная', '', '#030B13', '#A6A9AC', '#01060A', '#f4f1ea'),
    tone('ny-ledyanaya', 'Ледяная', '', '#A5F3FC', '#DFFAFD', '#5A858A', '#1c1410'),
    tone('ny-teplaya', 'Тёплая', '', '#FDBA74', '#FEE6CE', '#8B663F', '#1c1410'),
    tone('ny-severnaya', 'Северная', '', '#0E7490', '#AACED8', '#073F4F', '#f4f1ea'),
    tone('ny-polyarka', 'Полярка', '', '#0284C7', '#A6D3EB', '#01486D', '#f4f1ea'),
    tone('ny-zimnik', 'Зимник', '', '#334155', '#B7BCC3', '#1C232E', '#f4f1ea'),
  ],
  autumn: [
    tone('au-tykva', 'Тыква', '', '#EA580C', '#F7C4A9', '#803006', '#f4f1ea'),
    tone('au-moh', 'Мох', '', '#3F6212', '#BBC8AC', '#223509', '#f4f1ea'),
    tone('au-ryabina', 'Рябина', '', '#DC2626', '#F2B3B3', '#791414', '#f4f1ea'),
    tone('au-med', 'Мёд', '', '#EAB308', '#F7E4A8', '#806204', '#1c1410'),
    tone('au-vinograd', 'Виноград', '', '#7E22CE', '#D1B1ED', '#451271', '#f4f1ea'),
    tone('au-pesok', 'Песок', '', '#E7C07A', '#F6E8D0', '#7F6943', '#1c1410'),
    tone('au-oliva', 'Олива', '', '#365314', '#B8C2AC', '#1D2D0B', '#f4f1ea'),
    tone('au-tuman', 'Туман', '', '#A8A29E', '#E0DEDD', '#5C5956', '#1c1410'),
    tone('au-kashtan', 'Каштан', '', '#7C2D12', '#D1B5AC', '#441809', '#f4f1ea'),
    tone('au-dym', 'Дым', '', '#78716C', '#CFCDCB', '#423E3B', '#f4f1ea'),
    tone('au-yantar', 'Янтарь', '', '#FF9F1C', '#FFDDAF', '#8C570F', '#1c1410'),
    tone('au-biryuza', 'Бирюза', '', '#0D9488', '#AAD9D5', '#07514A', '#f4f1ea'),
    tone('au-bagrec', 'Багрец', '', '#9B1B30', '#DCAFB6', '#550E1A', '#f4f1ea'),
    tone('au-laym', 'Лайм', '', '#84CC16', '#D3EDAD', '#48700C', '#1c1410'),
    tone('au-indigo', 'Индиго', '', '#4338CA', '#BDB9EC', '#241E6F', '#f4f1ea'),
    tone('au-korall', 'Коралл', '', '#FF6B4A', '#FFCBBF', '#8C3A28', '#1c1410'),
    tone('au-slanec', 'Сланец', '', '#64748B', '#C8CED6', '#373F4C', '#f4f1ea'),
    tone('au-zoloto', 'Золото', '', '#D4A017', '#EFDDAD', '#74580C', '#1c1410'),
    tone('au-fiolet', 'Фиолет', '', '#A855F7', '#E0C3FC', '#5C2E87', '#f4f1ea'),
    tone('au-myata', 'Мята', '', '#34D399', '#B7EFDB', '#1C7454', '#1c1410'),
    tone('au-klen', 'Клён', '', '#C2410C', '#E9BCA9', '#6A2306', '#f4f1ea'),
    tone('au-zhelud', 'Жёлудь', '', '#78350F', '#CFB8AB', '#421D08', '#f4f1ea'),
    tone('au-listva', 'Листва', '', '#65A30D', '#C9DEAA', '#375907', '#f4f1ea'),
    tone('au-izmoroz', 'Изморозь', '', '#E2E8F0', '#F4F6F9', '#7C7F84', '#1c1410'),
    tone('au-grib', 'Гриб', '', '#B3B3B5', '#E4E4E5', '#626263', '#1c1410'),
    tone('au-boloto', 'Болото', '', '#41642B', '#BCC8B4', '#233717', '#f4f1ea'),
    tone('au-glina', 'Глина', '', '#B45309', '#E4C2A8', '#632D04', '#f4f1ea'),
    tone('au-rzhavchina', 'Ржавчина', '', '#9A3412', '#DBB7AC', '#541C09', '#f4f1ea'),
    tone('au-ohra', 'Охра', '', '#CA8A04', '#ECD6A7', '#6F4B02', '#1c1410'),
    tone('au-siena', 'Сиена', '', '#A54529', '#DFBDB4', '#5A2516', '#f4f1ea'),
    tone('au-terrakota', 'Терракота', '', '#CD5223', '#EDC2B2', '#702D13', '#f4f1ea'),
    tone('au-korica', 'Корица', '', '#B05640', '#E3C3BC', '#602F23', '#f4f1ea'),
    tone('au-muskat', 'Мускат', '', '#854D0E', '#D4C0AA', '#492A07', '#f4f1ea'),
    tone('au-gvozdika', 'Гвоздика', '', '#9F1239', '#DDACB9', '#57091F', '#f4f1ea'),
    tone('au-shipovnik', 'Шиповник', '', '#E11D48', '#F4AFBE', '#7B0F27', '#f4f1ea'),
    tone('au-brusnika', 'Брусника', '', '#BE123C', '#E8ACBA', '#680921', '#f4f1ea'),
    tone('au-klyukva', 'Клюква', '', '#D61F4A', '#F0B0BF', '#751128', '#f4f1ea'),
    tone('au-ezhevika', 'Ежевика', '', '#4C1D95', '#C0AFD9', '#290F51', '#f4f1ea'),
    tone('au-chernika', 'Черника', '', '#1E3A8A', '#B0BAD6', '#101F4B', '#f4f1ea'),
    tone('au-sliva', 'Слива', '', '#7B2D8E', '#D0B5D7', '#43184E', '#f4f1ea'),
    tone('au-buryy', 'Бурый', '', '#834626', '#D3BEB3', '#482614', '#f4f1ea'),
    tone('au-ryzhiy', 'Рыжий', '', '#F56923', '#FBCAB2', '#863913', '#f4f1ea'),
    tone('au-mednyy', 'Медный', '', '#BF6420', '#E8C8B0', '#693711', '#f4f1ea'),
    tone('au-bronzovyy', 'Бронзовый', '', '#A16207', '#DEC8A8', '#583503', '#f4f1ea'),
    tone('au-olovyannyy', 'Оловянный', '', '#94A3B8', '#D9DEE6', '#515965', '#1c1410'),
    tone('au-sedoy', 'Седой', '', '#6F85A2', '#CCD4DE', '#3D4959', '#f4f1ea'),
    tone('au-paporotnik', 'Папоротник', '', '#166534', '#ADC9B7', '#0C371C', '#f4f1ea'),
    tone('au-hvoya', 'Хвоя', '', '#0F7A45', '#ABD0BD', '#084325', '#f4f1ea'),
    tone('au-piniya', 'Пиния', '', '#14532D', '#ACC2B5', '#0B2D18', '#f4f1ea'),
    tone('au-kedr', 'Кедр', '', '#4A7329', '#BFCEB4', '#283F16', '#f4f1ea'),
    tone('au-dub', 'Дуб', '', '#8E573D', '#D7C4BB', '#4E2F21', '#f4f1ea'),
    tone('au-bereza', 'Берёза', '', '#F5F5F4', '#FBFBFB', '#868686', '#1c1410'),
    tone('au-iva', 'Ива', '', '#BEC4CC', '#E8EAED', '#686B70', '#1c1410'),
    tone('au-osina', 'Осина', '', '#D6D3D1', '#F0EFEE', '#757472', '#1c1410'),
    tone('au-veresk', 'Вереск', '', '#C084FC', '#E8D3FD', '#69488A', '#1c1410'),
    tone('au-lavanda', 'Лаванда', '', '#A78BFA', '#E0D6FD', '#5B4C89', '#1c1410'),
    tone('au-shalfey', 'Шалфей', '', '#84A98C', '#D3E0D6', '#485C4D', '#1c1410'),
    tone('au-chabrec', 'Чабрец', '', '#6B7280', '#CBCDD2', '#3A3E46', '#f4f1ea'),
    tone('au-rozmarin', 'Розмарин', '', '#4D7C0F', '#C0D1AB', '#2A4408', '#f4f1ea'),
    tone('au-lavrovyy', 'Лавровый', '', '#4C7542', '#C0CEBC', '#294024', '#f4f1ea'),
    tone('au-tykvennyy', 'Тыквенный', '', '#F97316', '#FCCEAD', '#883F0C', '#1c1410'),
    tone('au-karamel', 'Карамель', '', '#D97706', '#F1CFA7', '#774103', '#f4f1ea'),
    tone('au-patoka', 'Патока', '', '#92400E', '#D8BCAA', '#502307', '#f4f1ea'),
    tone('au-klenovyy', 'Кленовый', '', '#E7373D', '#F6B9BB', '#7F1E21', '#f4f1ea'),
    tone('au-greckiy', 'Грецкий', '', '#996854', '#DBCAC3', '#54392E', '#f4f1ea'),
    tone('au-funduk', 'Фундук', '', '#9D5125', '#DCC2B2', '#562C14', '#f4f1ea'),
    tone('au-zheludevyy', 'Жёлудевый', '', '#A8623C', '#E0C8BA', '#5C3521', '#f4f1ea'),
    tone('au-kashtanovyy', 'Каштановый', '', '#873E29', '#D5BBB4', '#4A2216', '#f4f1ea'),
    tone('au-orehovyy', 'Ореховый', '', '#AC731E', '#E1CEB0', '#5E3F10', '#f4f1ea'),
    tone('au-kofeynyy', 'Кофейный', '', '#A4796B', '#DFD0CB', '#5A423A', '#f4f1ea'),
    tone('au-kakao', 'Какао', '', '#8B4518', '#D6BDAE', '#4C250D', '#f4f1ea'),
    tone('au-espresso', 'Эспрессо', '', '#451A03', '#BDAEA6', '#250E01', '#f4f1ea'),
    tone('au-latte', 'Латте', '', '#D6B48B', '#F0E4D6', '#75634C', '#1c1410'),
    tone('au-kapuchino', 'Капучино', '', '#B78435', '#E5D3B8', '#64481D', '#f4f1ea'),
    tone('au-tryufel', 'Трюфель', '', '#44403C', '#BDBCBA', '#252321', '#f4f1ea'),
    tone('au-shokolad', 'Шоколад', '', '#AF8A82', '#E3D6D3', '#604B47', '#1c1410'),
    tone('au-iriskovyy', 'Ирисковый', '', '#E4881D', '#F5D5AF', '#7D4A0F', '#1c1410'),
    tone('au-vafelnyy', 'Вафельный', '', '#FDE68A', '#FEF6D6', '#8B7E4B', '#1c1410'),
    tone('au-medovyy', 'Медовый', '', '#FBBF24', '#FDE8B2', '#8A6913', '#1c1410'),
    tone('au-pryanyy', 'Пряный', '', '#D8633A', '#F1C8BA', '#76361F', '#f4f1ea'),
    tone('au-zakatnyy', 'Закатный', '', '#04842D', '#A7D3B5', '#024818', '#f4f1ea'),
    tone('au-rassvetnyy', 'Рассветный', '', '#FDA4AF', '#FEDFE3', '#8B5A60', '#1c1410'),
    tone('au-sumerechnyy', 'Сумеречный', '', '#6366F1', '#C8C9FA', '#363884', '#f4f1ea'),
    tone('au-poldnevnyy', 'Полдневный', '', '#FACC15', '#FDEDAD', '#89700B', '#1c1410'),
    tone('au-osenniy', 'Осенний', '', '#007A3A', '#A5D0BA', '#00431F', '#f4f1ea'),
    tone('au-noyabrskiy', 'Ноябрьский', '', '#838283', '#D3D3D3', '#484748', '#f4f1ea'),
    tone('au-oktyabrskiy', 'Октябрьский', '', '#E37451', '#F5CEC2', '#7C3F2C', '#1c1410'),
    tone('au-sentyabrskiy', 'Сентябрьский', '', '#D59B1B', '#F0DCAF', '#75550E', '#1c1410'),
    tone('au-bagryanyy', 'Багряный', '', '#B91C1C', '#E6AFAF', '#650F0F', '#f4f1ea'),
    tone('au-purpurnyy', 'Пурпурный', '', '#8933E5', '#D5B7F5', '#4B1C7D', '#f4f1ea'),
    tone('au-rubinovyy', 'Рубиновый', '', '#EC2E5F', '#F8B5C7', '#811934', '#f4f1ea'),
    tone('au-granatovyy', 'Гранатовый', '', '#AA2350', '#E1B2C1', '#5D132C', '#f4f1ea'),
    tone('au-vishnevyy', 'Вишнёвый', '', '#C92353', '#ECB2C2', '#6E132D', '#f4f1ea'),
    tone('au-bordovyy', 'Бордовый', '', '#7F1D1D', '#D2AFAF', '#450F0F', '#f4f1ea'),
    tone('au-malinovyy', 'Малиновый', '', '#DB2777', '#F2B3CF', '#781541', '#f4f1ea'),
    tone('au-alyy', 'Алый', '', '#EF4444', '#F9BDBD', '#832525', '#f4f1ea'),
    tone('au-oranzhevyy', 'Оранжевый', '', '#0F9544', '#ABD9BD', '#085125', '#f4f1ea'),
    tone('au-mandarinovyy', 'Мандариновый', '', '#FB923C', '#FDD8BA', '#8A5021', '#1c1410'),
    tone('au-persikovyy', 'Персиковый', '', '#FDBA74', '#FEE6CE', '#8B663F', '#1c1410'),
    tone('au-abrikosovyy', 'Абрикосовый', '', '#08CB8B', '#A8ECD6', '#046F4C', '#f4f1ea'),
  ],
  birthday: [
    tone('bd-limon', 'Лимон', '', '#FACC15', '#FDEDAD', '#89700B', '#1c1410'),
    tone('bd-nebo', 'Небо', '', '#0EA5E9', '#AADFF7', '#075A80', '#f4f1ea'),
    tone('bd-korall', 'Коралл', '', '#FF6B4A', '#FFCBBF', '#8C3A28', '#1c1410'),
    tone('bd-myata', 'Мята', '', '#34D399', '#B7EFDB', '#1C7454', '#1c1410'),
    tone('bd-fuksiya', 'Фуксия', '', '#DB2777', '#F2B3CF', '#781541', '#f4f1ea'),
    tone('bd-chernila', 'Чернила', '', '#1E1B4B', '#B0AFC0', '#100E29', '#f4f1ea'),
    tone('bd-persik', 'Персик', '', '#FB923C', '#FDD8BA', '#8A5021', '#1c1410'),
    tone('bd-laym', 'Лайм', '', '#84CC16', '#D3EDAD', '#48700C', '#1c1410'),
    tone('bd-sahar', 'Сахар', '', '#FF4D8D', '#FFC0D7', '#8C2A4D', '#f4f1ea'),
    tone('bd-siren', 'Сирень', '', '#8B5CF6', '#D6C5FB', '#4C3287', '#f4f1ea'),
    tone('bd-yantar', 'Янтарь', '', '#FF9F1C', '#FFDDAF', '#8C570F', '#1c1410'),
    tone('bd-biryuza', 'Бирюза', '', '#0D9488', '#AAD9D5', '#07514A', '#f4f1ea'),
    tone('bd-bagrec', 'Багрец', '', '#9B1B30', '#DCAFB6', '#550E1A', '#f4f1ea'),
    tone('bd-les', 'Лес', '', '#15803D', '#ADD2BB', '#0B4621', '#f4f1ea'),
    tone('bd-indigo', 'Индиго', '', '#4338CA', '#BDB9EC', '#241E6F', '#f4f1ea'),
    tone('bd-oranzh', 'Оранж', '', '#F97316', '#FCCEAD', '#883F0C', '#1c1410'),
    tone('bd-slanec', 'Сланец', '', '#64748B', '#C8CED6', '#373F4C', '#f4f1ea'),
    tone('bd-zoloto', 'Золото', '', '#D4A017', '#EFDDAD', '#74580C', '#1c1410'),
    tone('bd-fiolet', 'Фиолет', '', '#A855F7', '#E0C3FC', '#5C2E87', '#f4f1ea'),
    tone('bd-cian', 'Циан', '', '#06B6D4', '#A7E5EF', '#036474', '#f4f1ea'),
    tone('bd-sharik', 'Шарик', '', '#EF4444', '#F9BDBD', '#832525', '#f4f1ea'),
    tone('bd-konfetti', 'Конфетти', '', '#F472B6', '#FBCDE5', '#863E64', '#1c1410'),
    tone('bd-bant', 'Бант', '', '#EC4899', '#F8BEDB', '#812754', '#f4f1ea'),
    tone('bd-tort', 'Торт', '', '#FDE68A', '#FEF6D6', '#8B7E4B', '#1c1410'),
    tone('bd-krem', 'Крем', '', '#FEF3C7', '#FEFAEB', '#8B856D', '#1c1410'),
    tone('bd-beze', 'Безе', '', '#FFF1F2', '#FFFAFA', '#8C8485', '#1c1410'),
    tone('bd-marshmellou', 'Маршмеллоу', '', '#FCE7F3', '#FDF6FA', '#8A7F85', '#1c1410'),
    tone('bd-zhele', 'Желе', '', '#FF83CD', '#FFD3ED', '#8C4870', '#1c1410'),
    tone('bd-marmelad', 'Мармелад', '', '#06A353', '#A7DEC2', '#03592D', '#f4f1ea'),
    tone('bd-ledenec', 'Леденец', '', '#FA555B', '#FDC3C5', '#892E32', '#f4f1ea'),
    tone('bd-vanil', 'Ваниль', '', '#0904DE', '#A8A7F3', '#04027A', '#f4f1ea'),
    tone('bd-karamel', 'Карамель', '', '#D97706', '#F1CFA7', '#774103', '#f4f1ea'),
    tone('bd-shokolad', 'Шоколад', '', '#78350F', '#CFB8AB', '#421D08', '#f4f1ea'),
    tone('bd-klubnika', 'Клубника', '', '#E11D48', '#F4AFBE', '#7B0F27', '#f4f1ea'),
    tone('bd-malina', 'Малина', '', '#E6388E', '#F6B9D7', '#7E1E4E', '#f4f1ea'),
    tone('bd-chernika', 'Черника', '', '#1E3A8A', '#B0BAD6', '#101F4B', '#f4f1ea'),
    tone('bd-vishnya', 'Вишня', '', '#BE123C', '#E8ACBA', '#680921', '#f4f1ea'),
    tone('bd-arbuz', 'Арбуз', '', '#F43F5E', '#FBBBC6', '#862233', '#f4f1ea'),
    tone('bd-dynya', 'Дыня', '', '#A3E635', '#DEF6B8', '#597E1D', '#1c1410'),
    tone('bd-ananas', 'Ананас', '', '#05DD2C', '#A7F3B5', '#027918', '#f4f1ea'),
    tone('bd-kivi', 'Киви', '', '#8FDD2D', '#D7F3B5', '#4E7918', '#1c1410'),
    tone('bd-mango', 'Манго', '', '#11B46A', '#ABE4CA', '#09633A', '#f4f1ea'),
    tone('bd-papayya', 'Папайя', '', '#04842D', '#A7D3B5', '#024818', '#f4f1ea'),
    tone('bd-kokos', 'Кокос', '', '#FFF7ED', '#FFFCF8', '#8C8782', '#1c1410'),
    tone('bd-banan', 'Банан', '', '#FDE047', '#FEF4BE', '#8B7B27', '#1c1410'),
    tone('bd-greypfrut', 'Грейпфрут', '', '#FB7185', '#FDCDD4', '#8A3E49', '#1c1410'),
    tone('bd-laymovyy', 'Лаймовый', '', '#AEF74C', '#E2FCC0', '#5F8729', '#1c1410'),
    tone('bd-myatnyy', 'Мятный', '', '#2DD4BF', '#B5EFE8', '#187469', '#1c1410'),
    tone('bd-mentol', 'Ментол', '', '#5EEAD4', '#C6F7EF', '#338074', '#1c1410'),
    tone('bd-evkalipt', 'Эвкалипт', '', '#0F766E', '#ABCFCC', '#08403C', '#f4f1ea'),
    tone('bd-roza', 'Роза', '', '#FF5075', '#FFC1CE', '#8C2C40', '#f4f1ea'),
    tone('bd-pion', 'Пион', '', '#06829C', '#A7D3DC', '#034755', '#f4f1ea'),
    tone('bd-tyulpan', 'Тюльпан', '', '#0A94E4', '#A9D9F5', '#05517D', '#f4f1ea'),
    tone('bd-narciss', 'Нарцисс', '', '#08F15E', '#A8FAC6', '#048433', '#1c1410'),
    tone('bd-orhideya', 'Орхидея', '', '#C026D3', '#E8B3EF', '#691474', '#f4f1ea'),
    tone('bd-iris', 'Ирис', '', '#6366F1', '#C8C9FA', '#363884', '#f4f1ea'),
    tone('bd-fialka', 'Фиалка', '', '#966D0D', '#DACBAA', '#523B07', '#f4f1ea'),
    tone('bd-vasilek', 'Василёк', '', '#3B82F6', '#BAD3FB', '#204787', '#f4f1ea'),
    tone('bd-nezabudka', 'Незабудка', '', '#60A5FA', '#C7DFFD', '#345A89', '#1c1410'),
    tone('bd-gortenziya', 'Гортензия', '', '#A5B4FC', '#DFE4FD', '#5A638A', '#1c1410'),
    tone('bd-shampanskoe', 'Шампанское', '', '#08F7A1', '#A8FCDE', '#048758', '#1c1410'),
    tone('bd-igristoe', 'Игристое', '', '#FEF08A', '#FEF9D6', '#8B844B', '#1c1410'),
    tone('bd-pudra', 'Пудра', '', '#FBCFE8', '#FDEEF6', '#8A717F', '#1c1410'),
    tone('bd-blestki', 'Блёстки', '', '#1308B8', '#ACA8E6', '#0A0465', '#f4f1ea'),
    tone('bd-glitter', 'Глиттер', '', '#E879F9', '#F6D0FC', '#7F4288', '#1c1410'),
    tone('bd-raduga', 'Радуга', '', '#15A5FB', '#ADDFFD', '#0B5A8A', '#f4f1ea'),
    tone('bd-neon', 'Неон', '', '#22D3EE', '#B1EFF9', '#127482', '#1c1410'),
    tone('bd-plazma', 'Плазма', '', '#B3660E', '#E4C9AA', '#623807', '#f4f1ea'),
    tone('bd-kometa', 'Комета', '', '#38BDF8', '#B9E7FC', '#1E6788', '#1c1410'),
    tone('bd-salyut', 'Салют', '', '#056672', '#A7C9CD', '#02383E', '#f4f1ea'),
    tone('bd-svecha', 'Свеча', '', '#FBBF24', '#FDE8B2', '#8A6913', '#1c1410'),
    tone('bd-ogonek', 'Огонёк', '', '#0F9544', '#ABD9BD', '#085125', '#f4f1ea'),
    tone('bd-iskorka', 'Искорка', '', '#06D03B', '#A7EEBA', '#037220', '#f4f1ea'),
    tone('bd-zvezdochka', 'Звёздочка', '', '#10EE43', '#ABF9BD', '#088224', '#1c1410'),
    tone('bd-luna', 'Луна', '', '#E2E8F0', '#F4F6F9', '#7C7F84', '#1c1410'),
    tone('bd-solnce', 'Солнце', '', '#F59E0B', '#FBDDA9', '#865606', '#1c1410'),
    tone('bd-rassvet', 'Рассвет', '', '#FDA4AF', '#FEDFE3', '#8B5A60', '#1c1410'),
    tone('bd-zakat', 'Закат', '', '#1AA65B', '#AEDFC5', '#0E5B32', '#f4f1ea'),
    tone('bd-oblako', 'Облако', '', '#EDF907', '#F8FCA8', '#828803', '#1c1410'),
    tone('bd-vata', 'Вата', '', '#F8FAFC', '#FCFDFD', '#88898A', '#1c1410'),
    tone('bd-zefir', 'Зефир', '', '#06E0FF', '#A7F4FF', '#037B8C', '#1c1410'),
    tone('bd-plombir', 'Пломбир', '', '#0A0804', '#A9A8A7', '#050402', '#f4f1ea'),
    tone('bd-tiramisu', 'Тирамису', '', '#A16207', '#DEC8A8', '#583503', '#f4f1ea'),
    tone('bd-ekler', 'Эклер', '', '#834626', '#D3BEB3', '#482614', '#f4f1ea'),
    tone('bd-ponchik', 'Пончик', '', '#1193B3', '#ABD9E4', '#095062', '#f4f1ea'),
    tone('bd-kapkeyk', 'Капкейк', '', '#F9A8D4', '#FCE0EF', '#885C74', '#1c1410'),
    tone('bd-makaron', 'Макарон', '', '#04B9EB', '#A7E6F8', '#026581', '#f4f1ea'),
    tone('bd-praline', 'Пралине', '', '#92400E', '#D8BCAA', '#502307', '#f4f1ea'),
    tone('bd-tryufel', 'Трюфель', '', '#44403C', '#BDBCBA', '#252321', '#f4f1ea'),
    tone('bd-funduk', 'Фундук', '', '#9D5125', '#DCC2B2', '#562C14', '#f4f1ea'),
    tone('bd-ametist', 'Аметист', '', '#7C3AED', '#D1BAF8', '#441F82', '#f4f1ea'),
    tone('bd-sapfir', 'Сапфир', '', '#1D4ED8', '#AFC1F1', '#0F2A76', '#f4f1ea'),
    tone('bd-izumrud', 'Изумруд', '', '#059669', '#A7DACA', '#025239', '#f4f1ea'),
    tone('bd-rubin', 'Рубин', '', '#EC2E5F', '#F8B5C7', '#811934', '#f4f1ea'),
    tone('bd-topaz', 'Топаз', '', '#00AF22', '#A5E3B1', '#006012', '#f4f1ea'),
    tone('bd-opal', 'Опал', '', '#F5D0FE', '#FBEEFE', '#86728B', '#1c1410'),
    tone('bd-zhemchug', 'Жемчуг', '', '#030B13', '#A6A9AC', '#01060A', '#f4f1ea'),
    tone('bd-perlamutr', 'Перламутр', '', '#07F80A', '#A8FCA9', '#038805', '#1c1410'),
    tone('bd-hrustal', 'Хрусталь', '', '#E0F2FE', '#F4FAFE', '#7B858B', '#1c1410'),
    tone('bd-almaz', 'Алмаз', '', '#EB0315', '#F8A6AD', '#81010B', '#f4f1ea'),
  ],
  casual: [
    tone('cs-list', 'Лист', '', '#16A34A', '#ADDEBF', '#0C5928', '#f4f1ea'),
    tone('cs-yagoda', 'Ягода', '', '#E11D48', '#F4AFBE', '#7B0F27', '#f4f1ea'),
    tone('cs-nebo', 'Небо', '', '#0EA5E9', '#AADFF7', '#075A80', '#f4f1ea'),
    tone('cs-pesok', 'Песок', '', '#E7C07A', '#F6E8D0', '#7F6943', '#1c1410'),
    tone('cs-chernila', 'Чернила', '', '#1E1B4B', '#B0AFC0', '#100E29', '#f4f1ea'),
    tone('cs-myata', 'Мята', '', '#34D399', '#B7EFDB', '#1C7454', '#1c1410'),
    tone('cs-persik', 'Персик', '', '#FB923C', '#FDD8BA', '#8A5021', '#1c1410'),
    tone('cs-siren', 'Сирень', '', '#8B5CF6', '#D6C5FB', '#4C3287', '#f4f1ea'),
    tone('cs-krem', 'Крем', '', '#FEF3C7', '#FEFAEB', '#8B856D', '#1c1410'),
    tone('cs-tuman', 'Туман', '', '#A8A29E', '#E0DEDD', '#5C5956', '#1c1410'),
    tone('cs-yantar', 'Янтарь', '', '#FF9F1C', '#FFDDAF', '#8C570F', '#1c1410'),
    tone('cs-biryuza', 'Бирюза', '', '#0D9488', '#AAD9D5', '#07514A', '#f4f1ea'),
    tone('cs-bagrec', 'Багрец', '', '#9B1B30', '#DCAFB6', '#550E1A', '#f4f1ea'),
    tone('cs-laym', 'Лайм', '', '#84CC16', '#D3EDAD', '#48700C', '#1c1410'),
    tone('cs-indigo', 'Индиго', '', '#4338CA', '#BDB9EC', '#241E6F', '#f4f1ea'),
    tone('cs-korall', 'Коралл', '', '#FF6B4A', '#FFCBBF', '#8C3A28', '#1c1410'),
    tone('cs-slanec', 'Сланец', '', '#64748B', '#C8CED6', '#373F4C', '#f4f1ea'),
    tone('cs-zoloto', 'Золото', '', '#D4A017', '#EFDDAD', '#74580C', '#1c1410'),
    tone('cs-fiolet', 'Фиолет', '', '#A855F7', '#E0C3FC', '#5C2E87', '#f4f1ea'),
    tone('cs-cian', 'Циан', '', '#06B6D4', '#A7E5EF', '#036474', '#f4f1ea'),
    tone('cs-kamen', 'Камень', '', '#78716C', '#CFCDCB', '#423E3B', '#f4f1ea'),
    tone('cs-galka', 'Галька', '', '#B3B3B5', '#E4E4E5', '#626263', '#1c1410'),
    tone('cs-rakushka', 'Ракушка', '', '#FDE68A', '#FEF6D6', '#8B7E4B', '#1c1410'),
    tone('cs-more', 'Море', '', '#0284C7', '#A6D3EB', '#01486D', '#f4f1ea'),
    tone('cs-briz', 'Бриз', '', '#7DD3FC', '#D1EFFD', '#44748A', '#1c1410'),
    tone('cs-volna', 'Волна', '', '#19B600', '#AEE5A5', '#0D6400', '#f4f1ea'),
    tone('cs-pena', 'Пена', '', '#F8FAFC', '#FCFDFD', '#88898A', '#1c1410'),
    tone('cs-dyuna', 'Дюна', '', '#F2D191', '#FAEED8', '#85724F', '#1c1410'),
    tone('cs-tropinka', 'Тропинка', '', '#A16207', '#DEC8A8', '#583503', '#f4f1ea'),
    tone('cs-polyana', 'Поляна', '', '#4ADE80', '#BFF3D2', '#287A46', '#1c1410'),
    tone('cs-lug', 'Луг', '', '#55EF97', '#C3F9DA', '#2E8353', '#1c1410'),
    tone('cs-pole', 'Поле', '', '#CA8A04', '#ECD6A7', '#6F4B02', '#1c1410'),
    tone('cs-roscha', 'Роща', '', '#166534', '#ADC9B7', '#0C371C', '#f4f1ea'),
    tone('cs-sad', 'Сад', '', '#22C55E', '#B1EAC6', '#126C33', '#f4f1ea'),
    tone('cs-ogorod', 'Огород', '', '#65A30D', '#C9DEAA', '#375907', '#f4f1ea'),
    tone('cs-teplica', 'Теплица', '', '#86EFAC', '#D4F9E1', '#49835E', '#1c1410'),
    tone('cs-balkon', 'Балкон', '', '#94A3B8', '#D9DEE6', '#515965', '#1c1410'),
    tone('cs-okno', 'Окно', '', '#BAE6FD', '#E6F6FE', '#667E8B', '#1c1410'),
    tone('cs-podokonnik', 'Подоконник', '', '#E7E5E4', '#F6F5F5', '#7F7D7D', '#1c1410'),
    tone('cs-shtora', 'Штора', '', '#C4B5FD', '#EAE5FE', '#6B638B', '#1c1410'),
    tone('cs-len', 'Лён', '', '#F2F6FB', '#FAFBFD', '#85878A', '#1c1410'),
    tone('cs-hlopok', 'Хлопок', '', '#F5F5F4', '#FBFBFB', '#868686', '#1c1410'),
    tone('cs-sherst', 'Шерсть', '', '#D6D3D1', '#F0EFEE', '#757472', '#1c1410'),
    tone('cs-shelk', 'Шёлк', '', '#FCE7F3', '#FDF6FA', '#8A7F85', '#1c1410'),
    tone('cs-barhat', 'Бархат', '', '#7C3AED', '#D1BAF8', '#441F82', '#f4f1ea'),
    tone('cs-zamsha', 'Замша', '', '#AC731E', '#E1CEB0', '#5E3F10', '#f4f1ea'),
    tone('cs-kozha', 'Кожа', '', '#78350F', '#CFB8AB', '#421D08', '#f4f1ea'),
    tone('cs-bumaga', 'Бумага', '', '#030B13', '#A6A9AC', '#01060A', '#f4f1ea'),
    tone('cs-karton', 'Картон', '', '#D6B48B', '#F0E4D6', '#75634C', '#1c1410'),
    tone('cs-mel', 'Мел', '', '#F1F5F9', '#FAFBFC', '#848688', '#1c1410'),
    tone('cs-ugol', 'Уголь', '', '#1F2937', '#B0B4B9', '#11161E', '#f4f1ea'),
    tone('cs-grafit', 'Графит', '', '#374151', '#B9BCC2', '#1E232C', '#f4f1ea'),
    tone('cs-sepiya', 'Сепия', '', '#92400E', '#D8BCAA', '#502307', '#f4f1ea'),
    tone('cs-ohra', 'Охра', '', '#D59B1B', '#F0DCAF', '#75550E', '#1c1410'),
    tone('cs-umbra', 'Умбра', '', '#834626', '#D3BEB3', '#482614', '#f4f1ea'),
    tone('cs-siena', 'Сиена', '', '#9A3412', '#DBB7AC', '#541C09', '#f4f1ea'),
    tone('cs-kinovar', 'Киноварь', '', '#DC2626', '#F2B3B3', '#791414', '#f4f1ea'),
    tone('cs-lazur', 'Лазурь', '', '#0D95DE', '#AAD9F3', '#07517A', '#f4f1ea'),
    tone('cs-ultramarin', 'Ультрамарин', '', '#1D4ED8', '#AFC1F1', '#0F2A76', '#f4f1ea'),
    tone('cs-kobalt', 'Кобальт', '', '#1E40AF', '#B0BCE3', '#102360', '#f4f1ea'),
    tone('cs-hrom', 'Хром', '', '#9FB4CF', '#DDE4EE', '#576371', '#1c1410'),
    tone('cs-med', 'Медь', '', '#B45309', '#E4C2A8', '#632D04', '#f4f1ea'),
    tone('cs-bronza', 'Бронза', '', '#B78435', '#E5D3B8', '#64481D', '#f4f1ea'),
    tone('cs-latun', 'Латунь', '', '#E0AC32', '#F4E1B7', '#7B5E1B', '#1c1410'),
    tone('cs-olovo', 'Олово', '', '#CBD5E1', '#ECF0F4', '#6F757B', '#1c1410'),
    tone('cs-stal', 'Сталь', '', '#6F85A2', '#CCD4DE', '#3D4959', '#f4f1ea'),
    tone('cs-chugun', 'Чугун', '', '#2A3A4E', '#B4BAC1', '#171F2A', '#f4f1ea'),
    tone('cs-alyuminiy', 'Алюминий', '', '#E2E8F0', '#F4F6F9', '#7C7F84', '#1c1410'),
    tone('cs-titan', 'Титан', '', '#AAC5E6', '#E1EAF6', '#5D6C7E', '#1c1410'),
    tone('cs-nikel', 'Никель', '', '#BEC4CC', '#E8EAED', '#686B70', '#1c1410'),
    tone('cs-mhi', 'Мхи', '', '#3F6212', '#BBC8AC', '#223509', '#f4f1ea'),
    tone('cs-paporotnik', 'Папоротник', '', '#21764B', '#B1CFC0', '#124029', '#f4f1ea'),
    tone('cs-hvosch', 'Хвощ', '', '#4D7C0F', '#C0D1AB', '#2A4408', '#f4f1ea'),
    tone('cs-iva', 'Ива', '', '#C9D5E3', '#ECF0F5', '#6E757C', '#1c1410'),
    tone('cs-bereza', 'Берёза', '', '#00060B', '#A5A7A9', '#000306', '#f4f1ea'),
    tone('cs-osina', 'Осина', '', '#E1E4E8', '#F4F5F6', '#7B7D7F', '#1c1410'),
    tone('cs-yasen', 'Ясень', '', '#D4E6FA', '#EFF6FD', '#747E89', '#1c1410'),
    tone('cs-klen', 'Клён', '', '#C2410C', '#E9BCA9', '#6A2306', '#f4f1ea'),
    tone('cs-dub', 'Дуб', '', '#8E573D', '#D7C4BB', '#4E2F21', '#f4f1ea'),
    tone('cs-buk', 'Бук', '', '#E1C5A2', '#F4EADE', '#7B6C59', '#1c1410'),
    tone('cs-chay', 'Чай', '', '#C2954C', '#E9D9C0', '#6A5129', '#1c1410'),
    tone('cs-kofe', 'Кофе', '', '#996854', '#DBCAC3', '#54392E', '#f4f1ea'),
    tone('cs-kakao', 'Какао', '', '#8B4518', '#D6BDAE', '#4C250D', '#f4f1ea'),
    tone('cs-moloko', 'Молоко', '', '#FFFBEB', '#FFFDF8', '#8C8A81', '#1c1410'),
    tone('cs-slivki', 'Сливки', '', '#FFF7ED', '#FFFCF8', '#8C8782', '#1c1410'),
    tone('cs-med2', 'Мёд', '', '#EAB308', '#F7E4A8', '#806204', '#1c1410'),
    tone('cs-varene', 'Варенье', '', '#BE123C', '#E8ACBA', '#680921', '#f4f1ea'),
    tone('cs-sirop', 'Сироп', '', '#F59E0B', '#FBDDA9', '#865606', '#1c1410'),
    tone('cs-sok', 'Сок', '', '#F97316', '#FCCEAD', '#883F0C', '#1c1410'),
    tone('cs-limonad', 'Лимонад', '', '#FDE047', '#FEF4BE', '#8B7B27', '#1c1410'),
    tone('cs-rassvet', 'Рассвет', '', '#FDA4AF', '#FEDFE3', '#8B5A60', '#1c1410'),
    tone('cs-polden', 'Полдень', '', '#FACC15', '#FDEDAD', '#89700B', '#1c1410'),
    tone('cs-sumerki', 'Сумерки', '', '#6366F1', '#C8C9FA', '#363884', '#f4f1ea'),
    tone('cs-polnoch', 'Полночь', '', '#14213D', '#ACB1BB', '#0B1221', '#f4f1ea'),
    tone('cs-rassvetnyy', 'Рассветный', '', '#08B5C6', '#A8E5EB', '#04636C', '#f4f1ea'),
    tone('cs-dnevnoy', 'Дневной', '', '#08F7A1', '#A8FCDE', '#048758', '#1c1410'),
    tone('cs-vecherniy', 'Вечерний', '', '#874B04', '#D5C0A7', '#4A2902', '#f4f1ea'),
    tone('cs-nochnoy', 'Ночной', '', '#292C62', '#B4B5C8', '#161835', '#f4f1ea'),
    tone('cs-tihiy', 'Тихий', '', '#B5D6FD', '#E5F0FE', '#63758B', '#1c1410'),
    tone('cs-spokoynyy', 'Спокойный', '', '#A7F3D0', '#E0FAEE', '#5B8572', '#1c1410'),
  ],
}


export function themeOf(id) {
  return THEMES[id] || THEMES.newyear
}

export function themeToken(id) {
  return themeOf(id)
}

export function colorAt(theme, index) {
  const list = PALETTES[theme] || PALETTES.newyear
  return list[((index % list.length) + list.length) % list.length]
}

function hslToHex(h, s, l) {
  s /= 100
  l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = (n) => {
    const k = (n + h / 30) % 12
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * c)
      .toString(16)
      .padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase()
}

function syntheticTone(id) {
  const raw = String(id || '').trim()
  const syn = /^x-h(\d+)/i.exec(raw)
  let hue
  if (syn) {
    hue = Number(syn[1]) % 360
  } else {
    let hash = 0
    for (let i = 0; i < raw.length; i++) hash = (hash * 33 + raw.charCodeAt(i)) >>> 0
    hue = hash % 360
  }
  const base = hslToHex(hue, 72, 48)
  const soft = hslToHex(hue, 55, 78)
  const deep = hslToHex(hue, 70, 32)
  return tone(raw || 'x-unknown', 'Оттенок', '', base, soft, deep, '#f4f1ea')
}

export function colorById(theme, id) {
  const list = PALETTES[theme] || PALETTES.newyear
  if (!id) return list[0]
  const key = String(id).trim()
  const found = list.find((c) => c.id === key)
  if (found) return found
  for (const palette of Object.values(PALETTES)) {
    const hit = palette.find((c) => c.id === key)
    if (hit) return hit
  }
  // overflow / legacy ids — unique hex per code, never collapse to the same swatch
  return syntheticTone(key)
}

export function peopleCount(count) {
  const n = Number(count) || 0
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 14) return `${n} участников`
  if (mod10 === 1) return `${n} участник`
  if (mod10 >= 2 && mod10 <= 4) return `${n} участника`
  return `${n} участников`
}

export function currencyOf(id) {
  return CURRENCIES.find((c) => c.id === id) || CURRENCIES[0]
}

export function money(value, currency) {
  if (value == null || value === '') return ''
  const cash = currencyOf(currency)
  return `${value} ${cash.short}`
}

export function readBudget(value) {
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : 0
}

export function formatWhen(ts) {
  if (!ts) return ''
  return new Intl.DateTimeFormat('ru', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts))
}

export function toInput(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function fromInput(value) {
  if (!value) return null
  const ts = new Date(value).getTime()
  return Number.isFinite(ts) ? ts : null
}

export function isDrawnRoom(room, now = Date.now()) {
  if (!room) return false
  if (room.forceDrawn || room.drawLocked) return true
  if (room.phase && room.phase !== 'REGISTRATION') return true
  return Boolean(room.drawAt && room.drawAt <= now)
}

// Keep remaining demo helpers used by older pages if present
export function withPresence(room, presence) {
  const next = readPresence(presence)
  if (room.presence === next) return room
  return { ...room, presence: next }
}
