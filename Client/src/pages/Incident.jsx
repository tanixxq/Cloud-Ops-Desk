
import { useEffect, useState } from 'react';
import {
  Search,
  Plus,
  RefreshCw,
  AlertCircle,
  X,
  Trash2,
  Pencil,
} from 'lucide-react';
import { format } from 'date-fns';
import api from '../services/api';

const severityStyles = {
  Low: 'bg-[#83B99B]/10 text-[#83B99B]',
  Medium: 'bg-[#E5B66B]/10 text-[#E5B66B]',
  High: 'bg-[#E58B83]/10 text-[#E58B83]',
  Critical: 'bg-[#E58B83]/15 text-[#F08F86]',
};

const statusStyles = {
  Open: 'bg-[#E5B66B]/10 text-[#E5B66B]',
  Investigating: 'bg-[#65B6C8]/10 text-[#65B6C8]',
  Resolved: 'bg-[#83B99B]/10 text-[#83B99B]',
};

const emptyForm = {
  title: '',
  description: '',
  affectedService: '',
  severity: 'Medium',
  status: 'Open',
};

const Incident = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingIncident, setEditingIncident] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const fetchIncidents = async () => {
    try {
      const response = await api.get('/incidents', {
        params: {
          q: search || undefined,
          severity: severityFilter || undefined,
          status: statusFilter || undefined,
        },
      });

      const result = response.data.data;

      setIncidents(
        Array.isArray(result) ? result : result.incidents || []
      );

      setError('');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load incidents.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    const loadIncidents = async () => {
      try {
        const response = await api.get('/incidents', {
          params: {
            q: search || undefined,
            severity: severityFilter || undefined,
            status: statusFilter || undefined,
          },
          signal: controller.signal,
        });

        const result = response.data.data;

        setIncidents(
          Array.isArray(result) ? result : result.incidents || []
        );

        setError('');
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.response?.data?.message || 'Unable to load incidents.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadIncidents();

    return () => controller.abort();
  }, [search, severityFilter, statusFilter]);

  const openCreateForm = () => {
    setEditingIncident(null);
    setFormData(emptyForm);
    setFormError('');
    setShowForm(true);
  };

  const openEditForm = (incident) => {
    setEditingIncident(incident);
    setFormData({
      title: incident.title || '',
      description: incident.description || '',
      affectedService: incident.affectedService || '',
      severity: incident.severity || 'Medium',
      status: incident.status || 'Open',
    });
    setFormError('');
    setShowForm(true);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFormError('');

    try {
      if (editingIncident) {
        await api.patch(`/incidents/${editingIncident._id}`, formData);
      } else {
        await api.post('/incidents', formData);
      }

      setShowForm(false);
      setFormData(emptyForm);
      setEditingIncident(null);
      await fetchIncidents();
    } catch (err) {
      setFormError(
        err.response?.data?.message || 'Unable to save the incident.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (incidentId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this incident?'
    );

    if (!confirmed) return;

    try {
      await api.delete(`/incidents/${incidentId}`);
      await fetchIncidents();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete the incident.'
      );
    }
  };

  return (
    <div className="min-w-0 space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#E8EDF2]">
            Incidents
          </h1>
          <p className="mt-1 text-sm text-[#8295AA]">
            Track, investigate and manage service incidents.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-md bg-[#65B6C8] px-4 py-2.5 text-sm font-semibold text-[#101B2C] transition hover:bg-[#82C9D7]"
        >
          <Plus size={17} />
          Create incident
        </button>
      </div>

      {/* Filters */}
      <div className="flex min-w-0 flex-col gap-3 rounded-lg border border-[#263D55] bg-[#1B2B40] p-4 lg:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8295AA]"
          />
          <input
            type="text"
            placeholder="Search incidents..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-md border border-[#263D55] bg-[#142238] py-2.5 pl-10 pr-3 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
          />
        </div>

        <select
          value={severityFilter}
          onChange={(event) => setSeverityFilter(event.target.value)}
          className="w-full min-w-0 rounded-md border border-[#263D55] bg-[#142238] px-3 py-2.5 text-sm text-[#A7B5C5] outline-none focus:border-[#65B6C8] lg:w-auto"
        >
          <option value="">All severities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="w-full min-w-0 rounded-md border border-[#263D55] bg-[#142238] px-3 py-2.5 text-sm text-[#A7B5C5] outline-none focus:border-[#65B6C8] lg:w-auto"
        >
          <option value="">All statuses</option>
          <option value="Open">Open</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>

        <button
          onClick={() => {
            setLoading(true);
            fetchIncidents();
          }}
          title="Refresh incidents"
          className="flex w-full items-center justify-center rounded-md border border-[#263D55] px-3 py-2.5 text-[#A7B5C5] transition hover:bg-[#263D55] hover:text-white lg:w-auto"
        >
          <RefreshCw size={17} />
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-md border border-[#E58B83]/30 bg-[#E58B83]/10 px-4 py-3 text-sm text-[#E58B83]">
          {error}
        </div>
      )}

      {/* Incident register */}
      <div className="min-w-0 overflow-hidden rounded-lg border border-[#263D55] bg-[#1B2B40]">
        <div className="flex items-center justify-between border-b border-[#263D55] px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-[#E8EDF2]">
              Incident register
            </h2>
            <p className="mt-1 text-xs text-[#8295AA]">
              {incidents.length} incident(s) found
            </p>
          </div>
        </div>

        {loading ? (
          <div className="px-5 py-12 text-center text-sm text-[#8295AA]">
            Loading incidents...
          </div>
        ) : incidents.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <AlertCircle
              size={30}
              className="mx-auto mb-3 text-[#8295AA]"
            />
            <p className="font-medium text-[#E8EDF2]">
              No incidents found
            </p>
            <p className="mt-1 text-xs text-[#8295AA]">
              Create an incident or adjust your filters.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table: visible at 1024px and above */}
            <div className="hidden lg:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#142238] text-xs uppercase tracking-wider text-[#8295AA]">
                  <tr>
                    <th className="px-5 py-3 font-medium">Incident</th>
                    <th className="px-5 py-3 font-medium">Service</th>
                    <th className="px-5 py-3 font-medium">Severity</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Created</th>
                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#263D55]">
                  {incidents.map((incident) => (
                    <tr
                      key={incident._id}
                      className="transition hover:bg-[#263D55]/40"
                    >
                      <td className="max-w-[260px] px-5 py-4">
                        <p className="truncate font-medium text-[#E8EDF2]">
                          {incident.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-[#8295AA]">
                          {incident.description}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-[#A7B5C5]">
                        {incident.affectedService}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded px-2.5 py-1 text-xs font-medium ${severityStyles[incident.severity] || ''}`}
                        >
                          {incident.severity}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded px-2.5 py-1 text-xs font-medium ${statusStyles[incident.status] || ''}`}
                        >
                          {incident.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-[#8295AA]">
                        {incident.createdAt
                          ? format(new Date(incident.createdAt), 'dd MMM yyyy')
                          : '—'}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditForm(incident)}
                            title="Edit incident"
                            className="rounded p-2 text-[#A7B5C5] transition hover:bg-[#263D55] hover:text-[#65B6C8]"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => handleDelete(incident._id)}
                            title="Delete incident"
                            className="rounded p-2 text-[#A7B5C5] transition hover:bg-[#E58B83]/10 hover:text-[#E58B83]"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile and tablet cards */}
            <div className="divide-y divide-[#263D55] lg:hidden">
              {incidents.map((incident) => (
                <article
                  key={incident._id}
                  className="min-w-0 space-y-3 p-4 sm:p-5"
                >
                  <div className="min-w-0">
                    <h3 className="break-words text-sm font-semibold text-[#E8EDF2]">
                      {incident.title}
                    </h3>
                    <p className="mt-1 break-words text-xs leading-5 text-[#8295AA]">
                      {incident.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-2.5 py-1 text-xs font-medium ${severityStyles[incident.severity] || ''}`}
                    >
                      {incident.severity}
                    </span>

                    <span
                      className={`rounded px-2.5 py-1 text-xs font-medium ${statusStyles[incident.status] || ''}`}
                    >
                      {incident.status}
                    </span>
                  </div>

                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="break-words text-xs text-[#A7B5C5]">
                        Service: {incident.affectedService}
                      </p>
                      <p className="mt-1 text-xs text-[#8295AA]">
                        Created:{' '}
                        {incident.createdAt
                          ? format(new Date(incident.createdAt), 'dd MMM yyyy')
                          : '—'}
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => openEditForm(incident)}
                        title="Edit incident"
                        className="rounded p-2 text-[#A7B5C5] transition hover:bg-[#263D55] hover:text-[#65B6C8]"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(incident._id)}
                        title="Delete incident"
                        className="rounded p-2 text-[#A7B5C5] transition hover:bg-[#E58B83]/10 hover:text-[#E58B83]"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Create / Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <div className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-lg border border-[#263D55] bg-[#1B2B40] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#263D55] px-6 py-4">
              <div>
                <h2 className="font-semibold text-[#E8EDF2]">
                  {editingIncident ? 'Edit incident' : 'Create incident'}
                </h2>
                <p className="mt-1 text-xs text-[#8295AA]">
                  Provide the incident details below.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded p-2 text-[#8295AA] hover:bg-[#263D55] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <label className="mb-1.5 block text-sm text-[#A7B5C5]">
                  Incident title
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  required
                  maxLength={120}
                  placeholder="e.g. API gateway returning 503 errors"
                  className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3 py-2.5 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-[#A7B5C5]">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  required
                  rows={3}
                  maxLength={2000}
                  placeholder="Describe the incident and its impact..."
                  className="w-full resize-y rounded-md border border-[#263D55] bg-[#142238] px-3 py-2.5 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-[#A7B5C5]">
                  Affected service
                </label>
                <input
                  name="affectedService"
                  value={formData.affectedService}
                  onChange={handleFormChange}
                  required
                  maxLength={100}
                  placeholder="e.g. Authentication Service"
                  className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3 py-2.5 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm text-[#A7B5C5]">
                    Severity
                  </label>
                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleFormChange}
                    className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3 py-2.5 text-sm text-[#E8EDF2] outline-none focus:border-[#65B6C8]"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-[#A7B5C5]">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                    className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3 py-2.5 text-sm text-[#A7B5C5] outline-none focus:border-[#65B6C8]"
                  >
                    <option value="Open">Open</option>
                    <option value="Investigating">Investigating</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>

              {formError && (
                <p className="rounded-md border border-[#E58B83]/30 bg-[#E58B83]/10 px-3 py-2 text-sm text-[#E58B83]">
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap justify-end gap-3 border-t border-[#263D55] pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md border border-[#263D55] px-4 py-2 text-sm text-[#A7B5C5] hover:bg-[#263D55]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-[#65B6C8] px-4 py-2 text-sm font-semibold text-[#101B2C] transition hover:bg-[#82C9D7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingIncident
                      ? 'Save changes'
                      : 'Create incident'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Incident;
