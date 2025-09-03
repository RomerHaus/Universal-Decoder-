(function() {
  const input = document.getElementById('decoder-input');
  const cipherSelect = document.getElementById('decoder-cipher');
  const button = document.getElementById('decoder-run');
  const output = document.getElementById('decoder-output');
  const ciphers = {
    morse: text => {
      const map = { A:'•−', B:'−•••', C:'−•−•', D:'−••', E:'•', F:'••−•', G:'−−•', H:'••••', I:'••', J:'•−−−', K:'−•−', L:'•−••', M:'−−', N:'−•', O:'−−−', P:'•−−•', Q:'−−•−', R:'•−•', S:'•••', T:'−', U:'••−', V:'•••−', W:'•−−', X:'−••−', Y:'−•−−', Z:'−−••', '0':'−−−−−', '1':'•−−−−', '2':'••−−−', '3':'•••−−', '4':'••••−', '5':'•••••', '6':'−••••', '7':'−−•••', '8':'−−−••', '9':'−−−−•', ' ':' / ' };
      return text.toUpperCase().split('').map(c=> map[c]||c).join(' ');
    },

    binary: text => text.split('').map(c => c.charCodeAt(0).toString(2).padStart(8,'0')).join(' '),
    caesar: (text, shift=3) => text.toUpperCase().split('').map(c=> {
      if(c >= 'A' && c <= 'Z') return String.fromCharCode((c.charCodeAt(0)-65+shift)%26 + 65);
      return c;
    }).join('')
  };

  button.addEventListener('click', () => {
    const val = input.value || '';
    const cipher = cipherSelect.value;
   const fn = ciphers[cipher];
    output.textContent = fn ? fn(val) : 'Error: cipher not found';
  });
})();