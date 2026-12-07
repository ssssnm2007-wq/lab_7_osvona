// ===== Функции варианта 5 =====

// 1. Числа — задача 1
function sumThree(a, b, c) {
  return a + b + c;
}

// 2. Строки — задача 1
function lastChar(str) {
  return str.charAt(str.length - 1);
}

// 3. Булевы — задача 2
function isTrue(value) {
  return value === true;
}

// 4. Объекты — задача 3
function isEqual(obj1, obj2) {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}

// 5. Массивы — задача 2
function contains(array, element) {
  return array.includes(element);
}

// 6. forEach — задача 3
function toUpperCase(array) {
  array.forEach(function (item) {
    console.log(String(item).toUpperCase());
  });
  return array;
}

// 7. map — задача 5
function numbersToStrings(array) {
  return array.map(function (item) {
    return String(item);
  });
}

// ===== Вспомогательные функции =====

function show(id, text, isError) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.classList.toggle('error', !!isError);
}

function parseStringList(str) {
  return str.split(',').map(s => s.trim()).filter(s => s !== '');
}

function parseNumberList(str) {
  return parseStringList(str).map(Number);
}

// ===== Обработчики кнопок =====

function runSumThree() {
  const a = Number(document.getElementById('p-a').value);
  const b = Number(document.getElementById('p-b').value);
  const c = Number(document.getElementById('p-c').value);
  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    return show('res-sumthree', 'Введите три числа!', true);
  }
  show('res-sumthree', `${a} + ${b} + ${c} = ${sumThree(a, b, c)}`);
}

function runLastChar() {
  const str = document.getElementById('s-str').value;
  if (str.length === 0) {
    return show('res-lastchar', 'Введите непустую строку!', true);
  }
  show('res-lastchar', `lastChar("${str}") = "${lastChar(str)}"`);
}

function runIsTrue() {
  const raw = document.getElementById('b-value').value.trim().toLowerCase();
  let value;
  if (raw === 'true') value = true;
  else if (raw === 'false') value = false;
  else if (raw !== '' && !isNaN(Number(raw))) value = Number(raw);
  else value = raw;
  show('res-istrue', `isTrue(${JSON.stringify(value)}) = ${isTrue(value)}`);
}

function runIsEqual() {
  const raw1 = document.getElementById('o-obj1').value;
  const raw2 = document.getElementById('o-obj2').value;
  let obj1, obj2;
  try {
    obj1 = JSON.parse(raw1);
    obj2 = JSON.parse(raw2);
  } catch (e) {
    return show('res-isequal', 'Некорректный JSON в одном из объектов!', true);
  }
  show('res-isequal', `isEqual(obj1, obj2) = ${isEqual(obj1, obj2)}`);
}

function runContains() {
  const arr = parseStringList(document.getElementById('a-array').value);
  const rawEl = document.getElementById('a-element').value.trim();
  const element = rawEl !== '' && !isNaN(Number(rawEl)) ? Number(rawEl) : rawEl;
  // для includes важно совпадение типа: приведём массив к числам, если элемент — число
  const prepared = typeof element === 'number'
    ? arr.map(v => (v !== '' && !isNaN(Number(v)) ? Number(v) : v))
    : arr;
  show('res-contains', `contains([${prepared}], ${JSON.stringify(element)}) = ${contains(prepared, element)}`);
}

function runToUpperCase() {
  const arr = parseStringList(document.getElementById('f-array').value);
  if (arr.length === 0) {
    return show('res-touppercase', 'Введите непустой список строк!', true);
  }
  toUpperCase(arr);
  show('res-touppercase', `Строки [${arr.join(', ')}] выведены в верхнем регистре в консоль (F12 → Console)`);
}

function runNumbersToStrings() {
  const arr = parseNumberList(document.getElementById('m-array').value);
  if (arr.length === 0 || arr.some(isNaN)) {
    return show('res-numberstostrings', 'Введите числа через запятую!', true);
  }
  const result = numbersToStrings(arr);
  show('res-numberstostrings', `${JSON.stringify(result)} (типы: ${result.map(v => typeof v).join(', ')})`);
}