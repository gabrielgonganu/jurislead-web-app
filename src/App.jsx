import { useEffect, useState } from "react";
import "./App.css";

import { apiFetch } from "./services/api";

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadData() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const [dashboardData, leadsData] = await Promise.all([
        apiFetch("/dashboard"),
        apiFetch("/leads")
      ]);

      setDashboard(dashboardData);
      setLeads(leadsData);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const filteredLeads = leads.filter((lead) => {
    const searchableContent = [
      lead.name,
      lead.phone,
      lead.email,
      lead.legalArea,
      lead.source,
      lead.status,
      lead.priority,
      lead.caseDescription
    ]
      .join(" ")
      .toLowerCase();

    return searchableContent.includes(searchTerm.toLowerCase());
  });

  const summaryCards = [
    {
      label: "Total de leads",
      value: dashboard?.totalLeads ?? 0,
      description: "Leads cadastrados na base"
    },
    {
      label: "Novos",
      value: dashboard?.byStatus?.Novo ?? 0,
      description: "Aguardando primeiro contato"
    },
    {
      label: "Em atendimento",
      value: dashboard?.byStatus?.["Em atendimento"] ?? 0,
      description: "Casos em análise"
    },
    {
      label: "Qualificados",
      value: dashboard?.byStatus?.Qualificado ?? 0,
      description: "Leads com potencial confirmado"
    }
  ];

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

        {errorMessage && (
          <div className="alert">
            <strong>Erro:</strong> {errorMessage}
          </div>
        )}

        {isLoading ? (
          <section className="panel loading-panel">
            <p>Carregando dados da API...</p>
          </section>
        ) : (
          <>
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
                  <p>Lista carregada diretamente da sua API backend.</p>
                </div>

                <input
                  type="text"
                  placeholder="Buscar lead..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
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
                    {filteredLeads.map((lead) => (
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

                {filteredLeads.length === 0 && (
                  <div className="empty-state">
                    Nenhum lead encontrado.
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;