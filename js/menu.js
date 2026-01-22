$(document).ready(function () {
  var valor = 0;

  function updateBalance() {
    $('#valor').text(valor.toFixed(2));
  }

  $('#depositBtn').click(function () {
    var amount = parseFloat($('#amount').val());
    if (!isNaN(amount) && amount > 0) {
      valor += amount;
      updateBalance();
      $('#amount').val('');
      alert('Deposit realizado!');
      const tbody = $("#tablaMovimientos");
            const row = `<tr>
                    <td>${"Deposito"}</td>
                    <td>${amount}</td>
                  </tr>`;
            tbody.append(row);
    } else {
      alert('Monto invalido. Por favor ingrese un número positivo.');
    }
  });

  $('#retirarBtn').click(function () {
    var amount = parseFloat($('#amount').val());
    if (!isNaN(amount) && amount > 0 && amount <= valor) {
      valor -= amount;
      updateBalance();
      $('#amount').val('');
      alert('Retiro exitoso!');
      const tbody = $("#tablaMovimientos");
            const row = `<tr>
                    <td>${"Retiro"}</td>
                    <td>${amount}</td>
                  </tr>`;
            tbody.append(row);
    } else {
      alert('Cantidad no válida. Ingrese un número válido dentro de su saldo.');
    }
  });
});