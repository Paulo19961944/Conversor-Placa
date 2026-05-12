const mapa = {
    '0': 'A',
    '1': 'B',
    '2': 'C',
    '3': 'D',
    '4': 'E',
    '5': 'F',
    '6': 'G',
    '7': 'H',
    '8': 'I',
    '9': 'J'
  };

  const mapaReverso = {
    'A': '0',
    'B': '1',
    'C': '2',
    'D': '3',
    'E': '4',
    'F': '5',
    'G': '6',
    'H': '7',
    'I': '8',
    'J': '9'
  };

  function converterPlaca() {

    let placa = document
      .getElementById('placaInput')
      .value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');

    const resultado = document.getElementById('resultado');
    const tipoOriginal = document.getElementById('tipoOriginal');
    const placaConvertida = document.getElementById('placaConvertida');

    if (placa.length !== 7) {
      alert('Digite uma placa válida com 7 caracteres.');
      return;
    }

    const antigaRegex = /^[A-Z]{3}[0-9]{4}$/;
    const mercosulRegex = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

    let convertida = '';

    // ANTIGA -> MERCOSUL
    if (antigaRegex.test(placa)) {

      convertida =
        placa.substring(0, 4) +
        mapa[placa[4]] +
        placa.substring(5);

      tipoOriginal.innerHTML = `
        <i class="bi bi-upc-scan"></i>
        Antiga → Mercosul
      `;

      placaConvertida.innerHTML = `
        <div class="placa">
          <div class="mercosul-top">
            BRASIL
          </div>

          <div class="placa-body">
            ${convertida}
          </div>
        </div>
      `;
    }

    // MERCOSUL -> ANTIGA
    else if (mercosulRegex.test(placa)) {

      convertida =
        placa.substring(0, 4) +
        mapaReverso[placa[4]] +
        placa.substring(5);

      tipoOriginal.innerHTML = `
        <i class="bi bi-arrow-counterclockwise"></i>
        Mercosul → Antiga
      `;

      placaConvertida.innerHTML = `
        <div class="placa-antiga">
          ${convertida}
        </div>
      `;
    }

    else {
      alert('Formato de placa inválido.');
      return;
    }

    resultado.style.display = 'block';
  }
