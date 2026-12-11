
import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Clock,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import api from '../services/api';

const statCards = [
  {
    key: 'total',
    label: 'Total incidents',
    icon: Activity,
    iconColor: 'text-[#65B6C8]',
  },
  {
    key: 'open',
    label: 'Open',
    icon: AlertCircle,
    iconColor: 'text-[#E58B83]',
  },
  {
    key: 'investigating',
    label: 'Investigating',
    icon: Clock,
    iconColor: 'text-[#E5B66B]',
  },
  {
    key: 'resolved',
    label: 'Resolved',
    icon: CheckCircle2,
    iconColor: 'text-[#83B99B]',
  },
];

const severityStyles = {
  Low: 'bg-[#83B99B]/10 text-[#83B99B]',
  Medium: 'bg-[#65B6C8]/10 text-[#65B6C8]',
  High: 'bg-[#E5B66B]/10 text-[#E5B66B]',
  Critical: 'bg-[#E58B83]/10 text-[#E58B83]',
};

const statusStyles = {
  Open: 'bg-[#E58B83]/10 text-[#E58B83]',
  Investigating: 'bg-[#E5B66B]/10 text-[#E5B66B]',
  Resolved: 'bg-[#83B99B]/10 text-[#83B99B]',
};

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsResponse, incidentsResponse] = await Promise.all([
          api.get('/incidents/stats'),
          api.get('/incidents?limit=5'),
        ]);

        setStats(statsResponse.data.data);
        setIncidents(incidentsResponse.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load dashboard data.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <p className="text-sm text-[#8295AA]">
        Loading dashboard...
      </p>
    );
  }

  if (error) {
    return (
      <div className="border border-[#E58B83]/30 bg-[#E58B83]/10 p-4 text-sm text-[#E58B83]">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Dashboard heading */}
      <section>
        <p className="text-sm text-[#8295AA]">Overview</p>

        <h1 className="mt-1 text-2xl font-semibold text-[#E8EDF2]">
          Incident dashboard
        </h1>

        <p className="mt-2 text-sm text-[#A7B5C5]">
          Monitor service health and track ongoing incidents.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.key}
              className="border border-[#263D55] bg-[#1B2B40] p-5 transition hover:border-[#426780]"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#A7B5C5]">
                  {card.label}
                </p>

                <Icon size={19} className={card.iconColor} />
              </div>

              <p className="mt-4 text-3xl font-semibold text-[#E8EDF2]">
                {stats?.[card.key] ?? 0}
              </p>
            </div>
          );
        })}
      </section>

      {/* Recent incidents */}
      <section className="overflow-hidden border border-[#263D55] bg-[#1B2B40]">

        <div className="flex items-center justify-between border-b border-[#263D55] px-5 py-4">
          <div>
            <h2 className="font-medium text-[#E8EDF2]">
              Recent incidents
            </h2>

            <p className="mt-1 text-xs text-[#8295AA]">
              Latest five reported incidents
            </p>
          </div>

          <span className="bg-[#E58B83]/10 px-2 py-1 text-xs font-medium text-[#E58B83]">
            {stats?.critical ?? 0} critical
          </span>
        </div>

        {incidents.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <AlertCircle
              className="mx-auto text-[#8295AA]"
              size={30}
            />

            <p className="mt-3 text-sm font-medium text-[#E8EDF2]">
              No incidents yet
            </p>

            <p className="mt-1 text-xs text-[#8295AA]">
              Report an incident to see it appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden sm:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#263D55] bg-[#17263A] text-xs text-[#8295AA]">
                  <tr>
                    <th className="px-5 py-3 font-medium">Incident</th>
                    <th className="px-5 py-3 font-medium">Service</th>
                    <th className="px-5 py-3 font-medium">Severity</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Reported</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#263D55]">
                  {incidents.map((incident) => (
                    <tr
                      key={incident._id}
                      className="transition hover:bg-[#263D55]/40"
                    >
                      <td className="px-5 py-4 font-medium text-[#E8EDF2]">
                        {incident.title}
                      </td>

                      <td className="px-5 py-4 text-[#A7B5C5]">
                        {incident.affectedService}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-block px-2 py-1 text-xs font-medium ${
                            severityStyles[incident.severity] ||
                            'bg-[#263D55] text-[#A7B5C5]'
                          }`}
                        >
                          {incident.severity}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-block px-2 py-1 text-xs font-medium ${
                            statusStyles[incident.status] ||
                            'bg-[#263D55] text-[#A7B5C5]'
                          }`}
                        >
                          {incident.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-[#8295AA]">
                        {formatDistanceToNow(new Date(incident.createdAt), {
                          addSuffix: true,
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile incident cards */}
            <div className="sm:hidden divide-y divide-[#263D55]">
              {incidents.map((incident) => (
                <div
                  key={incident._id}
                  className="space-y-3 p-4"
                >
                  <div>
                    <p className="break-words text-sm font-medium text-[#E8EDF2]">
                      {incident.title}
                    </p>

                    <p className="mt-1 break-words text-xs text-[#8295AA]">
                      {incident.affectedService}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-1 text-xs font-medium ${
                        severityStyles[incident.severity] ||
                        'bg-[#263D55] text-[#A7B5C5]'
                      }`}
                    >
                      {incident.severity}
                    </span>

                    <span
                      className={`px-2 py-1 text-xs font-medium ${
                        statusStyles[incident.status] ||
                        'bg-[#263D55] text-[#A7B5C5]'
                      }`}
                    >
                      {incident.status}
                    </span>
                  </div>

                  <p className="text-xs text-[#8295AA]">
                    Reported{' '}
                    {formatDistanceToNow(new Date(incident.createdAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
