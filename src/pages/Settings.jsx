export default function Settings() {
  return (
    <section>
      <div className="section-heading">
        <div>
          <h1>Settings</h1>
          <p>Simple settings page for your dashboard starter.</p>
        </div>
      </div>

      <div className="card settings-card">
        <div className="settings-group">
          <label>Company Name</label>
          <input type="text" defaultValue="AdminPro" />
        </div>
        <div className="settings-group">
          <label>Support Email</label>
          <input type="email" defaultValue="support@adminpro.com" />
        </div>
        <div className="settings-group">
          <label>Theme</label>
          <select defaultValue="Light">
            <option>Light</option>
            <option>Dark</option>
          </select>
        </div>
        <button className="primary-button button-inline">Save Changes</button>
      </div>
    </section>
  );
}
