import './App.css';
import ContactForm from './components/ContactForm';
import FaqAccordion from './components/FaqAccordion';
import ProjectTable from './components/ProjectTable';
import TaskTracker from './components/TaskTracker';

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            FineWebs
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#task-tracker-heading">
                  Task Tracker
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#project-table-heading">
                  Project Table
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#faq-accordion-heading">
                  FAQ Accordion
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact-form-heading">
                  Contact Form
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="app-main">
        <TaskTracker />
        <ProjectTable />
        <FaqAccordion />
        <ContactForm />
      </main>
    </>
  );
}

export default App;
