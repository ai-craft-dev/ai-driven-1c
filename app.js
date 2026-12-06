/* ==========================================================================
   AI-Driven 1C Engineering — Interactive Animations & State
   ========================================================================== */

(() => {
  'use strict';

  // 1. Плавное появление элементов при прокрутке + анимация счётчиков
  const revealItems = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (target === 0) {
      el.textContent = '0' + suffix;
      return;
    }
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (!countersStarted && entry.target.classList.contains('metrics-grid')) {
            countersStarted = true;
            counters.forEach(animateCounter);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((el) => observer.observe(el));

  // 2. Фильтр матрицы «Эксперт 1С ↔ ИИ»
  const filterButtons = document.querySelectorAll('.filter-btn');
  const dualityGrid = document.getElementById('dualityGrid');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      dualityGrid.setAttribute('data-filter', btn.dataset.filter);
    });
  });

  // 3. Интерактивный анимированный конвейер восстановления РН
  const pipelineData = {
    forward: [
      {
        kicker: 'ШАГ 0 · ПОДГОТОВКА И ВАЛИДАЦИЯ',
        title: 'Настройка параметров среза и проверка безопасности',
        desc: 'Администратор открывает автономную обработку .epf через «Файл → Открыть», задаёт редактируемую дату среза (00:00:00), обязательную нижнюю границу отбора заказов (отсекает архивные годы), выбирает нужные виды заказов и пилотные склады.',
        tags: ['Роль: ПолныеПрава', 'ДатаСреза 00:00:00', '12 видов заказов', 'Отбор по складам'],
        safetyTitle: 'Гарантии на старте',
        safety: [
          'Типовая конфигурация и расширения не изменяются',
          'Проверка прав и корректности границ дат до любого обращения к данным',
          'Асинхронный выбор папки для хранения истории XML-снимков'
        ]
      },
      {
        kicker: 'ЭТАП 1 · НЕЗАКРЫТЫЕ ЗАКАЗЫ И СВЯЗАННЫЕ НАКЛАДНЫЕ',
        title: 'Умный отбор, автоснимок в XML и адресное переформирование',
        desc: 'По 9 «старым» регистрам отбираются незакрытые заказы и связанные с ними документы (включая сводные накладные и приходные ордера через ТоварыКПоступлению). Перед записью сохраняется XML-снимок исходных движений, после чего порциями по 25 документов вызывается штатный метод СформироватьИЗаписатьДвижения().',
        tags: ['9 старых регистров', 'ТоварыКПоступлению', 'СериализаторXDTO', '25 док. / порция'],
        safetyTitle: 'Защита данных Этапа 1',
        safety: [
          'Жёсткое отсечение заказов с отрицательным остатком (< 0)',
          '1 документ = 1 короткая транзакция, кнопка «Прервать» работает без зависаний',
          'Связанные накладные ищутся без нижней границы даты с флагом аномалий'
        ]
      },
      {
        kicker: 'ЭТАП 2 · ВЫРАВНИВАНИЕ ФАКТИЧЕСКОГО НАЛИЧИЯ',
        title: 'Пакетный расчёт дельты и КорректировкаРегистров по складам',
        desc: 'Поверх обновлённых движений Этапа 1 рассчитывается эталон (ТоварыНаСкладах с двунаправленной поправкой по ТоварыКОтгрузке для ордерных складов) и дельта с ЗапасыИПотребности. На каждый склад формируется отдельный документ КорректировкаРегистров с ТипЗаписи = ПервичнаяЗапись.',
        tags: ['ТоварыНаСкладах', 'ТоварыКОтгрузке', 'КорректировкаРегистров', '1 склад = 1 док.'],
        safetyTitle: 'Защита данных Этапа 2',
        safety: [
          'Фильтр «Склад ССЫЛКА Справочник.Склады» защищает цеховые кладовые',
          'Уникальная метка в комментарии отделяет документы обработки от чужих',
          'Помеченные на удаление корректировки переиспользуются без дублей'
        ]
      },
      {
        kicker: 'ЭТАП 3 · ВИТРИНЫ И КОНТРОЛЬНАЯ СВЕРКА',
        title: 'Пересчёт очереди распределения и проверка расхождений в ноль',
        desc: 'Запускается штатное фоновое задание отработки очереди ЗаданияКРаспределениюЗапасов с живым счётчиком остатка, открывается типовая проверка РаспределениеЗапасов, а финальная контрольная сверка на границу «Включая» подтверждает 0 расхождений.',
        tags: ['ЗаданияКРаспределениюЗапасов', 'РаспределениеЗапасов', 'ВидГраницы.Включая', '0 расхождений'],
        safetyTitle: 'Критерий приёмки',
        safety: [
          'Очередь ЗаданияКРаспределениюЗапасов = 0',
          'Таблица контрольной сверки пуста (0 строк расхождений)',
          'Колонка «Остаток» в «Обеспечении потребностей» совпадает с эталоном'
        ]
      }
    ],
    rollback: [
      {
        kicker: 'ОТКАТ · ПРИНЦИП ПОЛНОЙ ОБРАТИМОСТИ',
        title: 'Возврат в исходное состояние без восстановления всей базы',
        desc: 'Каждая модифицирующая фаза изначально спроектирована обратимой. Администратор может откатить отдельно Этап 2 (по конкретным складам) или полностью вернуть исходные движения Этапа 1 из сохранённого XML-снимка.',
        tags: ['Без простоя ИБ', 'Выборочный откат', 'История снимков', 'Протокол операций'],
        safetyTitle: 'Архитектурный принцип',
        safety: [
          'Резервные XML-снимки не затирают друг друга — сохраняется история запусков',
          'Чужие ручные корректировки регистров никогда не попадают в откат',
          'Каждая операция отката логируется в протокол и журнал регистрации'
        ]
      },
      {
        kicker: 'ОТКАТ ЭТАПА 1 · ИЗ ФАЙЛА XML-СНИМКА',
        title: 'Порционное восстановление наборов записей через XDTO',
        desc: 'Обработка асинхронно проверяет выбранный XML-файл (СуществуетАсинх / ЭтоФайлАсинх), десериализует исходные наборы через СериализаторXDTO.ПрочитатьXML() во временное хранилище сервера и порциями по 25 документов восстанавливает прежние движения.',
        tags: ['СериализаторXDTO', 'Временное хранилище', 'ОбменДанными.Загрузка', '25 док. / порция'],
        safetyTitle: 'Контроль целостности',
        safety: [
          'ТаблицаЗначений не передаётся на тонкий клиент — исключены ошибки сериализации',
          'Запись через ОбновлениеИнформационнойБазы.ЗаписатьДанные() без падения на остатках',
          'Явное напоминание выполнить шаг 3.2 для синхронизации витрины РаспределениеЗапасов'
        ]
      },
      {
        kicker: 'ОТКАТ ЭТАПА 2 · ВЫБОРОЧНО ПО СКЛАДАМ',
        title: 'Пометка выбранных КорректировкаРегистров на удаление',
        desc: 'В реестре ТаблицаКорректировок администратор отмечает нужные склады и запускает откат. Для каждого документа в отдельной транзакции вызывается УстановитьПометкуУдаления(Истина), что штатно снимает активность движений.',
        tags: ['ТаблицаКорректировок', 'УстановитьПометкуУдаления', 'Фильтр по метке', 'Автопересчёт'],
        safetyTitle: 'Чистота базы при повторе',
        safety: [
          'Никакого прямого физического удаления объектов (.Удалить())',
          'При повторном запуске Этапа 2 помеченный документ того же склада переиспользуется',
          'Сразу после отката автоматически запускается фоновый пересчёт витрин'
        ]
      },
      {
        kicker: 'ПОСЛЕ ОТКАТА · ФИНАЛИЗАЦИЯ ВИТРИН',
        title: 'Актуализация витрины РаспределениеЗапасов',
        desc: 'После отката Этапа 2 витрины пересчитываются фоновым заданием автоматически. После отката Этапа 1 (в режиме загрузки) выполняется штатная обработка ИсправлениеОшибокВРегистреСведенийРаспределениеЗапасов — витрины возвращаются в исходное состояние.',
        tags: ['Фоновое задание', 'Шаг 3.2', 'РаспределениеЗапасов', 'Чистый возврат'],
        safetyTitle: 'Результат отката',
        safety: [
          'Складские, бухгалтерские и партионные регистры не затрагивались ни на одном шаге',
          'Система полностью возвращена к исходному состоянию до запуска обработки',
          'Можно скорректировать параметры отбора и повторить прогон'
        ]
      }
    ]
  };

  const pipelineBoard = document.getElementById('pipelineBoard');
  const pipelineDetail = document.getElementById('pipelineDetail');
  const pipeNodes = document.querySelectorAll('.pipe-node');
  const pipeConnectors = document.querySelectorAll('.pipe-connector');
  const modeButtons = document.querySelectorAll('.mode-btn');
  const playBtn = document.getElementById('playPipelineBtn');
  const playLabel = document.getElementById('playPipelineLabel');

  let currentMode = 'forward';
  let currentStep = 0;
  let playTimer = null;

  const renderPipelineStep = (stepIndex) => {
    currentStep = stepIndex;
    const item = pipelineData[currentMode][stepIndex];

    pipeNodes.forEach((node, idx) => {
      node.classList.toggle('active', idx === stepIndex);
    });

    pipeConnectors.forEach((conn, idx) => {
      const shouldFlow =
        currentMode === 'forward' ? idx < stepIndex || playTimer !== null : idx >= stepIndex || playTimer !== null;
      conn.classList.toggle('flowing', shouldFlow);
    });

    // Перезапуск короткой анимации карточки
    pipelineDetail.style.animation = 'none';
    void pipelineDetail.offsetWidth;
    pipelineDetail.style.animation = '';

    pipelineDetail.innerHTML = `
      <div>
        <div class="detail-kicker">${item.kicker}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="detail-tags">
          ${item.tags.map((t) => `<span class="detail-tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="detail-safety">
        <div class="detail-safety-title">${item.safetyTitle}</div>
        <ul>
          ${item.safety.map((s) => `<li>${s}</li>`).join('')}
        </ul>
      </div>
    `;
  };

  const stopPlayback = () => {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
      playLabel.textContent = 'Запустить анимацию';
      renderPipelineStep(currentStep);
    }
  };

  pipeNodes.forEach((node) => {
    node.addEventListener('click', () => {
      stopPlayback();
      renderPipelineStep(Number(node.dataset.step));
    });
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopPlayback();
      modeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
      pipelineBoard.setAttribute('data-mode', currentMode);
      renderPipelineStep(currentMode === 'forward' ? 0 : 2);
    });
  });

  playBtn.addEventListener('click', () => {
    if (playTimer) {
      stopPlayback();
      return;
    }
    playLabel.textContent = 'Остановить';
    const order = currentMode === 'forward' ? [0, 1, 2, 3] : [2, 1, 3, 0];
    let pos = 0;
    renderPipelineStep(order[pos]);
    pipeConnectors.forEach((c) => c.classList.add('flowing'));

    playTimer = setInterval(() => {
      pos = (pos + 1) % order.length;
      renderPipelineStep(order[pos]);
      pipeConnectors.forEach((c) => c.classList.add('flowing'));
    }, 2400);
  });

  renderPipelineStep(0);

  // 4. Интерактивная формула ордерных складов
  const scenarios = {
    standard: {
      title: 'Неордерный склад: движения синхронны',
      desc: 'На обычном складе финансовый документ одновременно списывает товар из ТоварыНаСкладах и из ЗапасыИПотребности. Временного разрыва нет, поэтому поправка по ТоварыКОтгрузке равна нулю.',
      base: 100,
      minus: 0,
      plus: 0,
      total: 100,
      lit: ['base']
    },
    'fin-first': {
      title: 'Ордерный склад: сначала проведён финансовый документ, ордер — позже',
      desc: 'Реализация уже уменьшила ВНаличии в ЗапасыИПотребности на 20 шт., но на физическом складе (ТоварыНаСкладах) товар ещё числится до проведения Расходного ордера. Вычитаем КОтгрузкеОстаток, чтобы не завысить доступный остаток.',
      base: 100,
      minus: 20,
      plus: 0,
      total: 80,
      lit: ['base', 'minus']
    },
    'order-first': {
      title: 'Ордерный склад: сначала отгружен расходный ордер, финдокумент — позже',
      desc: 'Товар уже физически ушёл со склада по ордеру (ТоварыНаСкладах уменьшились на 15 шт.), но финансовый документ ещё не проведён и в ЗапасыИПотребности списание не отражено. Прибавляем КОформлениюОстаток, чтобы сбалансировать эталон.',
      base: 85,
      minus: 0,
      plus: 15,
      total: 100,
      lit: ['base', 'plus']
    }
  };

  const scenarioBtns = document.querySelectorAll('.scenario-btn');
  const scenarioViz = document.getElementById('scenarioViz');
  const fTerms = {
    base: document.getElementById('fTermBase'),
    minus: document.getElementById('fTermMinus'),
    plus: document.getElementById('fTermPlus')
  };

  const renderScenario = (key) => {
    const s = scenarios[key];
    Object.entries(fTerms).forEach(([k, el]) => {
      const active = s.lit.includes(k);
      el.classList.toggle('is-lit', active);
      el.classList.toggle('is-dim', !active);
    });

    scenarioViz.style.animation = 'none';
    void scenarioViz.offsetWidth;
    scenarioViz.style.animation = '';

    scenarioViz.innerHTML = `
      <div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="detail-tags">
          <span class="detail-tag">РН.ТоварыНаСкладах</span>
          <span class="detail-tag">РН.ТоварыКОтгрузке</span>
          <span class="detail-tag">Граница: 00:00:00 Исключая</span>
        </div>
      </div>
      <div class="calc-box">
        <div class="calc-row"><span>ТоварыНаСкладах (ВНаличии)</span><strong>${s.base} шт.</strong></div>
        <div class="calc-row"><span>− КОтгрузке (фин. документы)</span><strong>−${s.minus} шт.</strong></div>
        <div class="calc-row"><span>+ КОформлению (ордера)</span><strong>+${s.plus} шт.</strong></div>
        <div class="calc-row calc-total"><span>Эталон ВНаличии для ЗИП</span><strong>${s.total} шт.</strong></div>
      </div>
    `;
  };

  scenarioBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      scenarioBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderScenario(btn.dataset.scenario);
    });
  });

  renderScenario('standard');

  // 5. Вкладки артефактов
  const artifactTabs = document.querySelectorAll('.artifact-tab');
  const artifactPanes = document.querySelectorAll('.artifact-pane');

  artifactTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.artifact;
      artifactTabs.forEach((t) => t.classList.remove('active'));
      artifactPanes.forEach((p) => p.classList.toggle('active', p.dataset.pane === target));
      tab.classList.add('active');
    });
  });
})();
