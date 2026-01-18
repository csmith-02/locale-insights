import PageShell from '../components/PageShell.jsx'

function Home() {
  return (
    <PageShell title="Create Prompt">
      <section className="panel">
        <label htmlFor="prompt" className="field-label">
          Prompt
        </label>
        <textarea
          id="prompt"
          name="prompt"
          className="prompt-box"
          placeholder="Describe your current place in life — finances, goals, career, family, health, or anything you want reflected in your report."
          rows={8}
        />
      </section>
    </PageShell>
  )
}

export default Home
