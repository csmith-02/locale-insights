import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'

const reports = []

function ReportList() {
  return (
    <PageShell title="Report List">
      <section className="panel">
        <div className="panel-header">
          <h2>List of Reports</h2>
          <button type="button" className="secondary-button">
            Refresh
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Prompt #</th>
                <th>Quality</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty-cell">
                    No prompts available.
                  </td>
                </tr>
              ) : (
                reports.map((report) => (
                  <tr key={report.id}>
                    <td>{report.id}</td>
                    <td>{report.quality}%</td>
                    <td>
                      <span className={`status status-${report.status}`}>
                        {report.status}
                      </span>
                    </td>
                    <td>
                      {report.status === 'done' ? (
                        <Link
                          to={`/report/${report.id}`}
                          className="primary-button"
                        >
                          View Report
                        </Link>
                      ) : (
                        <span className="muted">Unavailable</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </PageShell>
  )
}

export default ReportList
