import { useParams } from 'react-router-dom'

function Report() {
  const { id } = useParams()

  return (
    <div className="report-page">
      <div className="report-card">
        <h1>Report {id}</h1>
        <p>This report page is ready for the detailed output.</p>
      </div>
    </div>
  )
}

export default Report
