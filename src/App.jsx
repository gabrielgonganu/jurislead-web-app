import { useEffect, useState } from "react";
import "./App.css";

import { apiFetch } from "./services/api";

const initialFilters = {
  search: "",
  status: "",
  priority: "",
  source: "",
  legalArea: ""
};

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [leads, setLeads] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [isLoading, setIsLoading] = useState(true);
  const [isLeadsLoading, setIsLeadsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadInitialData() {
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

  async function loadLeads(currentFilters = filters) {
    try {
      setIsLeadsLoading(true);
      setErrorMessage("");

      const params = new URLSearchParams();

      Object.entries(currentFilters).forEach(([key, value]) => {
        if (value) {
          params.append(key, value);
        }
      });

      const queryString = params.toString();

      const endpoint = queryString ? `/leads?${queryString}` : "/leads";

      const leadsData = await apiFetch(endpoint);

      setLeads(leadsData);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLeadsLoading(false);
    }
  }

  useEffect(() => {
    loadInitialData();
  }, []);

  function handleFilterChange(event) {
    const { name, value } = event.target;

    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value
    }));
  }

  function handleFilterSubmit(event) {
    event.preventDefault();

    loadLeads(filters);
  }

  function handleClearFilters() {
    setFilters(initialFilters);
    loadLeads(initialFilters);
  }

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
              </div>

              <form className="filters" onSubmit={handleFilterSubmit}>
                <input
                  type="text"
                  name="search"
                  placeholder="Buscar lead..."
                  value={filters.search}
                  onChange={handleFilterChange}
                />

                <select
                  name="status"
                  value={filters.status}
                  onChange={handleFilterChange}
                >
                  <option value="">Todos os status</option>
                  <option value="Novo">Novo</option>
                  <option value="Em atendimento">Em atendimento</option>
                  <option value="Qualificado">Qualificado</option>
                </select>

                <select
                  name="priority"
                  value={filters.priority}
                  onChange={handleFilterChange}
                >
                  <option value="">Todas as prioridades</option>
                  <option value="Alta">Alta</option>
                  <option value="Média">Média</option>
                  <option value="Urgente">Urgente</option>
                </select>

                <select
                  name="source"
                  value={filters.source}
                  onChange={handleFilterChange}
                >
                  <option value="">Todas as origens</option>
                  <option value="Google Ads">Google Ads</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Instagram">Instagram</option>
                </select>

                <select
                  name="legalArea"
                  value={filters.legalArea}
                  onChange={handleFilterChange}
                >
                  <option value="">Todas as áreas</option>
                  <option value="Trabalhista">Trabalhista</option>
                  <option value="Acidente de trabalho">Acidente de trabalho</option>
                  <option value="Cível">Cível</option>
                </select>

                <button className="primary-button" type="submit">
                  Aplicar filtros
                </button>

                <button
                  className="secondary-button"
                  type="button"
                  onClick={handleClearFilters}
                >
                  Limpar
                </button>
              </form>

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

                {isLeadsLoading && (
                  <div className="empty-state">
                    Carregando leads...
                  </div>
                )}

                {!isLeadsLoading && leads.length === 0 && (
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