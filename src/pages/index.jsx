import Layout from "./Layout.jsx";

import Landing from "./Landing";

import Dashboard from "./Dashboard";

import Strategies from "./Strategies";

import DemoTrading from "./DemoTrading";

import Portfolio from "./Portfolio";

import Leaderboard from "./Leaderboard";

import Settings from "./Settings";

import Home from "./Home";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Landing: Landing,
    
    Dashboard: Dashboard,
    
    Strategies: Strategies,
    
    DemoTrading: DemoTrading,
    
    Portfolio: Portfolio,
    
    Leaderboard: Leaderboard,
    
    Settings: Settings,
    
    Home: Home,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Landing />} />
                
                
                <Route path="/Landing" element={<Landing />} />
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Strategies" element={<Strategies />} />
                
                <Route path="/DemoTrading" element={<DemoTrading />} />
                
                <Route path="/Portfolio" element={<Portfolio />} />
                
                <Route path="/Leaderboard" element={<Leaderboard />} />
                
                <Route path="/Settings" element={<Settings />} />
                
                <Route path="/Home" element={<Home />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}