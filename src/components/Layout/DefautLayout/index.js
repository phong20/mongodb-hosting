import Header from './Header';
import SideBar from './SideBar';
import bg from '~/assets/images/London-light1.jpg';
import ScrollBar from '~/components/ScrollBar';
function DefautLayout({ children }) {
    return (
        <div
            style={{
                backgroundImage: `url(${bg})`,
                width: '100%',
                height: '100vh',
                backgroundSize: '1920px auto',
                backgroundRepeat: 'repeat',
                display: 'flex',
                width: '100%',
                minWidth: '768px',
                height: '100vh',
            }}
        >
            <SideBar />
            <Header />
            <div className="mainpage m-t-70">
                <ScrollBar>
                    <div className="container">{children}</div>
                </ScrollBar>
            </div>
        </div>
    );
}

export default DefautLayout;
