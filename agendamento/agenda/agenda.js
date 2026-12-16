// Sistema de Agendamento - Salão de Beleza
const formAgendamento = document.getElementById('form-agendamento');
const listaHorarios = document.getElementById('lista-horarios');

const agendamentos = [];

function salvarAgendamento(event) {
  event.preventDefault();

  const cliente = document.getElementById('nome-cliente')?.value.trim() || '';
  const servico = document.getElementById('servico')?.value.trim() || '';
  const data = document.getElementById('data')?.value.trim() || '';
  const hora = document.getElementById('hora')?.value.trim() || '';

  if (!cliente || !servico || !data || !hora) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  const novoAgendamento = {
    cliente,
    servico,
    data,
    hora,
    status: 'Confirmado'
  };

  agendamentos.push(novoAgendamento);
  atualizarAgenda();
  formAgendamento.reset();
}

function atualizarAgenda() {
  if (!listaHorarios) return;

  listaHorarios.innerHTML = '';

  agendamentos.forEach((ag) => {
    const item = document.createElement('div');
    item.className = 'agenda-item';
    item.innerHTML = `
      <strong>${ag.hora}</strong> (${ag.data}) - ${ag.cliente} (${ag.servico})
      <span class="badge">${ag.status}</span>
    `;
    listaHorarios.appendChild(item);
  });
}

if (formAgendamento) {
  formAgendamento.addEventListener('submit', salvarAgendamento);
}

console.log('Sistema de agendamento inicializado.');
