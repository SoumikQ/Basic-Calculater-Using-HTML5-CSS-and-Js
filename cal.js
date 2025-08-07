let a = document.getElementById('result');

function append(value) {
  if (a.value == '0' && value !== '.') {
    a.value = value;
  } else {
    a.value += value;
  }
}

function clearresult() {
  a.value = '';
}

function calculate() {
  try {
    a.value = eval(a.value) || '';
  } catch {
    a.value = 'Error';
  }
}
