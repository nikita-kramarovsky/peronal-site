import { PropsWithChildren } from 'react';
import './MainLayout.css';
import { Navbar } from '../../components/organisms/Navbar';
import { Footer } from '../../components/organisms/Footer';

const MainLayout = (props: PropsWithChildren) => {
    return (
      <div className="layout">
        <header>
          <Navbar />
        </header>
        <main>
          {props.children}
          <footer>
            <Footer />
          </footer>
        </main>
      </div>
    )
  }
export default MainLayout;