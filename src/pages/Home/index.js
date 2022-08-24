import tabs from './TabsList';
import TabsUI from '~/components/TabsUI';
import { MyQueries, Databases, Performance } from './components/Tabs';
import { useState, useEffect } from 'react';
function Home() {
    const [tabIndex, setTabIndex] = useState(0);
    const pathName = window.location.pathname;
    useEffect(() => {
        if (pathName === '/') {
            setTabIndex(0);
        } else if (pathName === '/myqueries') {
            setTabIndex(0);
        } else if (pathName === '/databases') {
            setTabIndex(1);
        } else if (pathName === '/performance') {
            setTabIndex(2);
        }
    }, [pathName]);
    return (
        <div className="home-container">
            <TabsUI tabs={tabs} index={tabIndex}>
                <MyQueries />
                <Databases />
                <Performance />
            </TabsUI>
        </div>
    );
}

export default Home;
