import './App.css';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Open Nimble Gravity opportunities</h1>
        <h2>Look for a role that fits you and apply</h2>
      </header>
      <main>
        <div>
            <p>There are 2 jobs available</p>
            <input type="text"  placeholder="search bar" />
        </div>
        <section>
            <ul>
              <li>
                <div>
                  <p>Job 1 title</p>
                  <button>apply</button>
                </div>
              </li>
              <li>
                <div>
                  <p>Job 2 title</p>
                  <button>apply</button>
                </div>
              </li>
              <li>
                <div>
                  <p>Job 3 title</p>
                  <button>apply</button>
                </div>
              </li>
            </ul>
        </section>
      </main>
      <footer>
        <p>Martín Calsina 2026</p>
      </footer>
    </div>
  );
}

export default App;
