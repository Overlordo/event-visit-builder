const sourceJson = `{
  "event": {
    "title": "Ночь в музее",
    "date": "15 ноября, 18:30",
    "place": "Музей космонавтики, проспект Мира, 111",
    "description": "Вечерняя программа с выставкой и экскурсиями",
    "meeting": "Сбор: 18:30. Начало: 19:00."
  },
  "services": [
    { "id": "guide", "title": "  Экскурсия с гидом  ", "price": 500 },
    { "id": "audio", "title": "Аудиогид", "price": 350 },
    { "id": "catalog", "title": "Каталог выставки", "price": 250 }
  ]
}`;

function buildReport(services, guideChecked, audioChecked, catalogChecked) {
  const items = services
    .filter(function (service) {
      return (service.id === 'guide' && guideChecked) ||
        (service.id === 'audio' && audioChecked) ||
        (service.id === 'catalog' && catalogChecked);
    })
    .map(function (service) {
      const { title, price } = service;
      return { title: title.trim(), price: price };
    });

  const total = items.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);

  return { count: items.length, total: total, items: items };
}

const eventTitle = document.querySelector('#event-title');
const eventDate = document.querySelector('#event-date');
const eventPlace = document.querySelector('#event-place');
const eventDescription = document.querySelector('#event-description');
const showProgram = document.querySelector('#show-program');
const program = document.querySelector('#program');
const dataError = document.querySelector('#data-error');
const serviceForm = document.querySelector('#service-form');
const guide = document.querySelector('#guide');
const audio = document.querySelector('#audio');
const catalog = document.querySelector('#catalog');
const choiceError = document.querySelector('#choice-error');
const result = document.querySelector('#result');
const reportJson = document.querySelector('#report-json');

let data;

try {
  data = JSON.parse(sourceJson);
} catch (error) {
  dataError.hidden = false;
}

function openProgram() {
  program.innerHTML = data.event.meeting;
  program.hidden = false;
}

function submitServices(event) {
  event.preventDefault();
  const report = buildReport(data.services, guide.checked, audio.checked, catalog.checked);

  if (report.count === 0) {
    choiceError.hidden = false;
    result.hidden = true;
    reportJson.hidden = true;
    return;
  }

  const titles = report.items.map(function (item) {
    return item.title;
  });

  result.innerHTML = 'Выбрано услуг: ' + report.count + '<br>' +
    'Итого: ' + report.total + ' руб.<br>' + titles.join('<br>');

  const json = JSON.stringify(report);
  JSON.parse(json);
  reportJson.textContent = json;

  choiceError.hidden = true;
  result.hidden = false;
  reportJson.hidden = false;
}

if (data) {
  eventTitle.textContent = data.event.title;
  eventDate.textContent = data.event.date;
  eventPlace.textContent = data.event.place;
  eventDescription.textContent = data.event.description;

  serviceForm.hidden = false;
  showProgram.addEventListener('click', openProgram);
  serviceForm.addEventListener('submit', submitServices);
}
