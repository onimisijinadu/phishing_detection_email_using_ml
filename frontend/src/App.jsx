import { ToastContainer } from 'react-toastify';

import { AppRouter } from './appRoutes';

function App() {
  return (
    <>
      <section id="center">
        <AppRouter />
      </section>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
