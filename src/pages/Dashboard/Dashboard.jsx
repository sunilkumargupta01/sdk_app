import React from "react";
import {Link} from 'react-router-dom'
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-menu">
      <button className="button">All Systems Operational</button>
      <div className="menu-text">
        <h1>SDK Showcase</h1>
        <p>
          Explore the power of Base44 Platform SDK with interactive demons 
          
        </p>
        <span className="small-para"> and real-time examples</span>.
      </div>
      <div className="feature">
        <div className="feature-list">
          <p>SDK Features</p>
          <h1>10+</h1>
        </div>
        <div className="feature-list">
          <p>Integrations</p>
          <h1>5+</h1>
        </div>
        <div className="feature-list">
          <p>Secure</p>
          <h1>100%</h1>
        </div>
      </div>
      <div className="large-menu">
        <div className="large-menu-list entity-list">
            <h1>Entity Manager</h1>
            <p>Complete CRUD operations with real time data management</p>
            <ul>
              <li>Create & Update</li>
              <li>Filter & Sort</li>
              <li>Delete Records</li>
            </ul>
            <button className="entity-button">Explore Entity Manager </button>
        </div>
        <div className="large-menu-list ai-list">
            <h1>AI Playground</h1>
            <p>Harness AI power with LLM and image generation</p>
            <ul>
              <li>Text Generation</li>
              <li>Web Context</li>
              <li>Image Creation</li>
            </ul>
            <button className="ai-button">Explore AI Playground </button>
        </div>
        
        
      </div>
      <div className="large-menu">
        <div className="large-menu-list file-list" >
            <h1>File Operations</h1>
            <p>Upload files and extract structured data with AI</p>
            <ul>
              <li>File Upload</li>
              <li>Data Extraction</li>
              <li>Smart Processing</li>
            </ul>
            <button className="file-button">Explore File Operations </button>
        </div>
        <div className="large-menu-list profile-list">
            <h1>Profile & Auth</h1>
            <p>User authentication and profile management</p>
            <ul>
              <li>User Data</li>
              <li>Auth Flow</li>
              <li>Secure Access</li>
            </ul>
            <button className="profile-button">Explore Profile & Auth </button>
        </div>
        
        
      </div>
      <div className="bottom-menu">
        
            <h1>Ready to Build?</h1>
            <p>Start exploring each feature to see how the Base44 SDK can power your applications</p>
            <button><Link to= '/manager'>Get Started</Link></button>
        </div>
      
    </div>
  );
};

export default Dashboard;
