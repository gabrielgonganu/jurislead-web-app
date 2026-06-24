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

const initialLeadForm = {
  name: "",
  phone: "",
  email: "",
  legalArea: "",
  source: "",
  status: "Novo",
  priority: "Média",
  caseDescription: ""
};

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [leads, setLeads] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [leadForm, setLeadForm] = useState(initialLeadForm);
  const [editingLeadId, setEditingLeadId] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLeadsLoading, setIsLeadsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingLeadId, setDeletingLeadId] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadDashboard() {
    const dashboardData = await apiFetch("/dashboard");
    setDashboard(dashboardData);
  }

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

  function handleLeadFormChange(event) {
    const { name, value } = event.target;

    setLeadForm((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  }

  function scrollToForm() {
    setTimeout(() => {
      const formSection = document.getElementById("new-lead");
      formSection?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  function handleShowCreateForm() {
    setLeadForm(initialLeadForm);
    setEditingLeadId(null);
    setSelectedLead(null);
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormVisible(true);
    scrollToForm();
  }

  function handleShowLeadDetails(lead) {
    setSelectedLead(lead);
    setErrorMessage("");
    setSuccessMessage("");
  }

  function handleCloseLeadDetails() {
    setSelectedLead(null);
  }

  function handleEditLead(lead) {
    setLeadForm({
      name: lead.name || "",
      phone: lead.phone || "",
      email: lead.email || "",
      legalArea: lead.legalArea || "",
      source: lead.source || "",
      status: lead.status || "Novo",
      priority: lead.priority || "Média",
      caseDescription: lead.caseDescription || ""
    });

    setEditingLeadId(lead.id);
    setSelectedLead(null);
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormVisible(true);
    scrollToForm();
  }

  function handleCloseForm() {
    setLeadForm(initialLeadForm);
    setEditingLeadId(null);
    setIsFormVisible(false);
  }

  async function handleLeadFormSubmit(event) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setErrorMessage("");
      setSuccessMessage("");

      const isEditing = Boolean(editingLeadId);

      const endpoint = isEditing ? `/leads/${editingLeadId}` : "/leads";
      const method = isEditing ? "PUT" : "POST";

      await apiFetch(endpoint, {
        method,
        body: JSON.stringify(leadForm)
      });

      setLeadForm(initialLeadForm);
      setEditingLeadId(null);
      setIsFormVisible(false);
      setSuccessMessage(
        isEditing
          ? "Lead atualizado com sucesso."
          : "Lead cadastrado com sucesso."
      );

      await Promise.all([
        loadLeads(filters),
        loadDashboard()
      ]);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteLead(lead) {
    const confirmDelete = window.confirm(
      `Deseja excluir o lead "${lead.name}"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeletingLeadId(lead.id);
      setErrorMessage("");
      setSuccessMessage("");

      await apiFetch(`/leads/${lead.id}`, {
        method: "DELETE"
      });

      setSuccessMessage("Lead excluído com sucesso.");

      await Promise.all([
        loadLeads(filters),
        loadDashboard()
      ]);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setDeletingLeadId(null);
    }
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

          <button
            className="menu-item menu-button"
            type="button"
            onClick={handleShowCreateForm}
          >
            Novo lead
          </button>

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

          <button
            className="primary-button"
            type="button"
            onClick={handleShowCreateForm}
          >
            Novo lead
          </button>
        </header>

        {errorMessage && (
          <div className="alert">
            <strong>Erro:</strong> {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="success-alert">
            {successMessage}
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

            {isFormVisible && (
              <section className="panel form-panel" id="new-lead">
                <div className="panel-header">
                  <div>
                    <h2>{editingLeadId ? "Editar lead" : "Novo lead"}</h2>
                    <p>
                      {editingLeadId
                        ? "Atualize as informações desta oportunidade jurídica."
                        : "Cadastre uma nova oportunidade jurídica na sua API."}
                    </p>
                  </div>

                  <button
                    className="secondary-button"
                    type="button"
                    onClick={handleCloseForm}
                  >
                    Fechar
                  </button>
                </div>

                <form className="lead-form" onSubmit={handleLeadFormSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Nome</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={leadForm.name}
                      onChange={handleLeadFormChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Telefone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="text"
                      value={leadForm.phone}
                      onChange={handleLeadFormChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">E-mail</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={leadForm.email}
                      onChange={handleLeadFormChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="legalArea">Área jurídica</label>
                    <select
                      id="legalArea"
                      name="legalArea"
                      value={leadForm.legalArea}
                      onChange={handleLeadFormChange}
                      required
                    >
                      <option value="">Selecione uma área</option>
                      <option value="Trabalhista">Trabalhista</option>
                      <option value="Acidente de trabalho">Acidente de trabalho</option>
                      <option value="Cível">Cível</option>
                      <option value="Previdenciário">Previdenciário</option>
                      <option value="Consumidor">Consumidor</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="source">Origem</label>
                    <select
                      id="source"
                      name="source"
                      value={leadForm.source}
                      onChange={handleLeadFormChange}
                      required
                    >
                      <option value="">Selecione uma origem</option>
                      <option value="Google Ads">Google Ads</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Instagram">Instagram</option>
                      <option value="Site">Site</option>
                      <option value="Indicação">Indicação</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="status">Status</label>
                    <select
                      id="status"
                      name="status"
                      value={leadForm.status}
                      onChange={handleLeadFormChange}
                      required
                    >
                      <option value="Novo">Novo</option>
                      <option value="Em atendimento">Em atendimento</option>
                      <option value="Qualificado">Qualificado</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="priority">Prioridade</label>
                    <select
                      id="priority"
                      name="priority"
                      value={leadForm.priority}
                      onChange={handleLeadFormChange}
                      required
                    >
                      <option value="Baixa">Baixa</option>
                      <option value="Média">Média</option>
                      <option value="Alta">Alta</option>
                      <option value="Urgente">Urgente</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="caseDescription">Descrição do caso</label>
                    <textarea
                      id="caseDescription"
                      name="caseDescription"
                      value={leadForm.caseDescription}
                      onChange={handleLeadFormChange}
                      rows="4"
                      required
                    />
                  </div>

                  <div className="form-actions full-width">
                    <button
                      className="primary-button"
                      type="submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? "Salvando..."
                        : editingLeadId
                          ? "Salvar alterações"
                          : "Cadastrar lead"}
                    </button>

                    <button
                      className="secondary-button"
                      type="button"
                      onClick={() => setLeadForm(initialLeadForm)}
                    >
                      Limpar formulário
                    </button>
                  </div>
                </form>
              </section>
            )}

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
                      <th>Ações</th>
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
                        <td>
                          <div className="table-actions">
                            <button
                              className="small-info-button"
                              type="button"
                              onClick={() => handleShowLeadDetails(lead)}
                            >
                              Ver
                            </button>

                            <button
                              className="small-secondary-button"
                              type="button"
                              onClick={() => handleEditLead(lead)}
                            >
                              Editar
                            </button>

                            <button
                              className="small-danger-button"
                              type="button"
                              onClick={() => handleDeleteLead(lead)}
                              disabled={deletingLeadId === lead.id}
                            >
                              {deletingLeadId === lead.id
                                ? "Excluindo..."
                                : "Excluir"}
                            </button>
                          </div>
                        </td>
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

      {selectedLead && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div>
                <p className="eyebrow">Detalhes do lead</p>
                <h2>{selectedLead.name}</h2>
                <p>
                  Informações completas da oportunidade jurídica selecionada.
                </p>
              </div>

              <button
                className="secondary-button"
                type="button"
                onClick={handleCloseLeadDetails}
              >
                Fechar
              </button>
            </div>

            <div className="details-grid">
              <div className="detail-item">
                <span>Telefone</span>
                <strong>{selectedLead.phone}</strong>
              </div>

              <div className="detail-item">
                <span>E-mail</span>
                <strong>{selectedLead.email || "Não informado"}</strong>
              </div>

              <div className="detail-item">
                <span>Área jurídica</span>
                <strong>{selectedLead.legalArea}</strong>
              </div>

              <div className="detail-item">
                <span>Origem</span>
                <strong>{selectedLead.source}</strong>
              </div>

              <div className="detail-item">
                <span>Status</span>
                <strong>{selectedLead.status}</strong>
              </div>

              <div className="detail-item">
                <span>Prioridade</span>
                <strong>{selectedLead.priority}</strong>
              </div>

              <div className="detail-item full-width">
                <span>Observação do caso</span>
                <p>{selectedLead.caseDescription}</p>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="primary-button"
                type="button"
                onClick={() => handleEditLead(selectedLead)}
              >
                Editar lead
              </button>

              <button
                className="secondary-button"
                type="button"
                onClick={handleCloseLeadDetails}
              >
                Voltar para lista
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;