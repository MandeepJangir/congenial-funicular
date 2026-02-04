const stats = [
  { label: "Monthly Sales", value: "₹ 18.4L", delta: "+12.4%" },
  { label: "Tax Collected", value: "₹ 2.1L", delta: "+4.8%" },
  { label: "Active Customers", value: "1,248", delta: "+32" }
];

const rates = [
  { metal: "Gold 22K", rate: "₹ 6,245/g" },
  { metal: "Gold 18K", rate: "₹ 5,080/g" },
  { metal: "Silver", rate: "₹ 78/g" },
  { metal: "Platinum", rate: "₹ 3,412/g" }
];

const invoices = [
  { id: "INV-2048", customer: "Aarav Mehta", total: "₹ 4,88,200", status: "Paid" },
  { id: "INV-2049", customer: "Riya Kapoor", total: "₹ 1,32,500", status: "Pending" },
  { id: "INV-2050", customer: "Ishaan Patel", total: "₹ 92,750", status: "Paid" }
];

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">♕</span>
          <div>
            <p className="brand-title">Royal Elegance</p>
            <p className="brand-subtitle">Jewelry Billing Suite</p>
          </div>
        </div>
        <nav className="nav">
          {[
            "Dashboard",
            "Customers",
            "Inventory",
            "Metal Rates",
            "New Invoice",
            "Settings"
          ].map((item) => (
            <button className="nav-item" key={item} type="button">
              {item}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p>Role: Admin</p>
          <p>Branch: Mumbai Central</p>
        </div>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h1>Welcome back, Ananya</h1>
            <p>Here is your royal overview for today.</p>
          </div>
          <div className="header-actions">
            <button className="ghost-button" type="button">
              Export Report
            </button>
            <button className="primary-button" type="button">
              Create Invoice
            </button>
          </div>
        </header>

        <section className="grid stats">
          {stats.map((stat) => (
            <article key={stat.label} className="card">
              <p className="card-label">{stat.label}</p>
              <h2>{stat.value}</h2>
              <span className="card-delta">{stat.delta}</span>
            </article>
          ))}
        </section>

        <section className="grid">
          <article className="card span-2">
            <div className="card-header">
              <h3>Sales Trends</h3>
              <span>Last 6 months</span>
            </div>
            <div className="chart-placeholder">
              <div className="chart-bar" style={{ height: "58%" }} />
              <div className="chart-bar" style={{ height: "72%" }} />
              <div className="chart-bar" style={{ height: "64%" }} />
              <div className="chart-bar" style={{ height: "80%" }} />
              <div className="chart-bar" style={{ height: "68%" }} />
              <div className="chart-bar" style={{ height: "92%" }} />
            </div>
            <p className="muted">Recharts integration planned for full analytics view.</p>
          </article>

          <article className="card">
            <div className="card-header">
              <h3>Quick Rates</h3>
              <span>Daily update</span>
            </div>
            <ul className="rate-list">
              {rates.map((rate) => (
                <li key={rate.metal}>
                  <span>{rate.metal}</span>
                  <strong>{rate.rate}</strong>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="card table-card">
          <div className="card-header">
            <h3>Recent Invoices</h3>
            <span>Auto-synced</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>{invoice.id}</td>
                  <td>{invoice.customer}</td>
                  <td>{invoice.total}</td>
                  <td>
                    <span className={`status ${invoice.status.toLowerCase()}`}>
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
