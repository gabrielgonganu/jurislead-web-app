import "./App.css";

const summaryCards = [
  {
    label: "Total de leads",
    value: 3,
    description: "Leads cadastrados na base"
  },
  {
    label: "Novos",
    value: 1,
    description: "Aguardando primeiro contato"
  },
  {
    label: "Em atendimento",
    value: 1,
    description: "Casos em análise"
  },
  {
    label: "Qualificados",
    value: 1,
    description: "Leads com potencial confirmado"
  }
];

const leads = [
  {
    id: 1,
    name: "Maria Silva",
    legalArea: "Trabalhista",
    source: "Google Ads",
    status: "Novo",
    priority: "Alta"
  },
  {
    id: 2,
    name: "João Pereira",
    legalArea: "Acidente de trabalho",
    source: "WhatsApp",
    status: "Em atendimento",
    priority: "Urgente"
  },
  {
    id: 3,
    name: "Ana Costa",
    legalArea: "Cível",
    source: "Instagram",
    status: "Qualificado",
    priority: "Média"
  }
];

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">J</div>

          <div>
            <strong>JurisLead</strong>
            <span>Web App</span>
          </div>
        </div>

        <nav className="menu">
          <a className="menu-item active" href="#dashboard">
            Dashboard
          </a>
          <a className="menu-item" href="#leads">
            Leads
          </a>
          <a className="menu-item" href="#new-lead">
            Novo lead
          </a>
          <a className="menu-item" href="#settings">
            Configurações
          </a>
        </nav>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">CRM Jurídico</p>
            <h1>Dashboard de leads</h1>
            <p className="subtitle">
              Acompanhe contatos, prioridades e oportunidades jurídicas em um só lugar.
            </p>
          </div>

          <button className="primary-button">Novo lead</button>
        </header>

        <section className="summary-grid" id="dashboard">
          {summaryCards.map((card) => (
            <article className="summary-card" key={card.label}>
              <span>{card.label}</span>
              <strong>{card.value}</strong>
              <p>{card.description}</p>
            </article>
          ))}
        </section>

        <section className="panel" id="leads">
          <div className="panel-header">
            <div>
              <h2>Leads recentes</h2>
              <p>Primeira visualização da lista que virá da sua API.</p>
            </div>

            <input type="text" placeholder="Buscar lead..." />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Área jurídica</th>
                  <th>Origem</th>
                  <th>Status</th>
                  <th>Prioridade</th>
                </tr>
              </thead>

              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td>{lead.name}</td>
                    <td>{lead.legalArea}</td>
                    <td>{lead.source}</td>
                    <td>
                      <span className="badge">{lead.status}</span>
                    </td>
                    <td>{lead.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;